import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { SiteNav } from '../components/SiteNav';
import { useLocalStore } from '../hooks/useLocalStore';
import { apiFetch } from '../lib/api';

type GamePhase = 'lobby' | 'creating' | 'waiting' | 'forging' | 'judging' | 'results';
type Model = { id: string; name: string; cost: number; accent: string };

const MODELS: Model[] = [
  { id: 'flux-schnell',  name: 'Flux Schnell',  cost: 2,  accent: '#10b981' },
  { id: 'flux-dev',      name: 'Flux Dev',      cost: 5,  accent: '#8b5cf6' },
  { id: 'ideogram-v2',   name: 'Ideogram V2',   cost: 8,  accent: '#f472b6' },
  { id: 'recraft-v3',    name: 'Recraft V3',    cost: 10, accent: '#f6c043' },
];

interface Room {
  id: string;
  name: string;
  host: string;
  players: number;
  maxPlayers: number;
  entryFee: number;
  prize: number;
  timeLimit: number;
  status: 'waiting' | 'active' | 'finished';
  targetTheme: string;
  accent: string;
}

const MOCK_ROOMS: Room[] = [
  { id: 'r1', name: 'The Emerald Gauntlet',  host: 'StarWeaver',   players: 3, maxPlayers: 6, entryFee: 10, prize: 54,  timeLimit: 120, status: 'waiting',  targetTheme: 'Mystical Forest',     accent: '#10b981' },
  { id: 'r2', name: 'Void Champions',        host: 'Arcanist',     players: 5, maxPlayers: 6, entryFee: 25, prize: 135, timeLimit: 90,  status: 'active',   targetTheme: 'Cosmic Nebula',       accent: '#8b5cf6' },
  { id: 'r3', name: 'Daily Free Match',      host: 'Aether Arena', players: 2, maxPlayers: 8, entryFee: 0,  prize: 0,   timeLimit: 180, status: 'waiting',  targetTheme: 'Open Theme',          accent: '#67e8f9' },
  { id: 'r4', name: 'Grand Prix — Season 3', host: 'Dreamwright',  players: 4, maxPlayers: 4, entryFee: 50, prize: 180, timeLimit: 60,  status: 'active',   targetTheme: 'Epic Fantasy Battle', accent: '#f6c043' },
];

interface Submission {
  player: string;
  prompt: string;
  imageUrl: string | null;
  score: number;
  isWinner: boolean;
}

const MOCK_RESULTS: Submission[] = [
  { player: 'You',        prompt: 'An ancient emerald forest with glowing runes etched into mossy stone archways, bioluminescent fungi, ethereal mist',     imageUrl: null, score: 94, isWinner: true  },
  { player: 'StarWeaver', prompt: 'Mystical woodland with magical symbols on old stones, blue glowing mushrooms, soft fog through ancient twisted trees',    imageUrl: null, score: 81, isWinner: false },
  { player: 'Arcanist',   prompt: 'Green enchanted forest, rune-covered ruins, glowing plants, atmospheric lighting',                                       imageUrl: null, score: 73, isWinner: false },
];

function RoomCard({ room, onJoin }: { room: Room; onJoin: (r: Room) => void }) {
  const isFull = room.players >= room.maxPlayers;
  const isActive = room.status === 'active';

  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden cursor-pointer"
      style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${room.accent}25` }}
      whileHover={!isFull && !isActive ? { background: `${room.accent}08`, borderColor: `${room.accent}45`, y: -2 } : {}}
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>

      {/* Status strip */}
      <div className="h-0.5 w-full" style={{ background: isActive ? `linear-gradient(90deg, ${room.accent}, transparent)` : `${room.accent}30` }} />

      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.9rem', color: '#f8fafc', marginBottom: 2 }}>{room.name}</div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em' }}>
              Hosted by {room.host}
            </div>
          </div>
          <div className="px-2 py-0.5 rounded-full"
            style={{ background: isActive ? `${room.accent}18` : 'rgba(255,255,255,0.06)', border: `1px solid ${isActive ? room.accent + '40' : 'rgba(255,255,255,0.1)'}` }}>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.5rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: isActive ? room.accent : 'rgba(255,255,255,0.3)' }}>
              {isActive ? '● Live' : room.status === 'finished' ? 'Ended' : 'Open'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="px-2 py-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Theme</div>
            <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.62rem', color: room.accent }}>{room.targetTheme}</div>
          </div>
          <div className="px-2 py-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Time</div>
            <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.62rem', color: 'rgba(255,255,255,0.6)' }}>{room.timeLimit}s</div>
          </div>
          <div className="px-2 py-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Players</div>
            <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.62rem', color: isFull ? '#ef4444' : 'rgba(255,255,255,0.6)' }}>{room.players}/{room.maxPlayers}</div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            {room.entryFee > 0 ? (
              <div className="flex items-center gap-1">
                <svg width="8" height="8" viewBox="0 0 24 24" fill="#f6c043"><path d="M12 2L9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z"/></svg>
                <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', color: '#f6c043' }}>{room.entryFee}</span>
                <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)' }}>entry →</span>
                <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', color: room.accent }}>{room.prize}</span>
                <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.25)' }}>prize pool</span>
              </div>
            ) : (
              <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', letterSpacing: '0.1em', color: '#67e8f9' }}>Free Entry</span>
            )}
          </div>

          <motion.button
            onClick={() => onJoin(room)}
            disabled={isFull || isActive}
            className="px-4 py-1.5 rounded-xl"
            style={{
              fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', fontWeight: 700,
              letterSpacing: '0.12em', textTransform: 'uppercase', cursor: isFull || isActive ? 'not-allowed' : 'pointer',
              background: isFull || isActive ? 'rgba(255,255,255,0.04)' : `${room.accent}22`,
              border: `1px solid ${isFull || isActive ? 'rgba(255,255,255,0.08)' : room.accent + '50'}`,
              color: isFull || isActive ? 'rgba(255,255,255,0.2)' : room.accent,
            }}
            whileHover={!isFull && !isActive ? { background: `${room.accent}35` } : {}}
            whileTap={!isFull && !isActive ? { scale: 0.95 } : {}}>
            {isFull ? 'Full' : isActive ? 'In Progress' : 'Join'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function PromptCagePage() {
  const { credits } = useLocalStore();
  const [, navigate] = useLocation();
  const [phase, setPhase] = useState<GamePhase>('lobby');
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [selectedModel, setSelectedModel] = useState<Model>(MODELS[0]);
  const [promptText, setPromptText] = useState('');
  const [timeLeft, setTimeLeft] = useState(120);
  const [generating, setGenerating] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [targetImage, setTargetImage] = useState<string | null>(null);
  const [targetLoading, setTargetLoading] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [createName, setCreateName] = useState('');
  const [createFee, setCreateFee] = useState(10);
  const [createTime, setCreateTime] = useState(120);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (phase === 'forging') {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(timerRef.current!);
            setPhase('judging');
            setTimeout(() => setPhase('results'), 2000);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [phase]);

  async function joinRoom(room: Room) {
    setActiveRoom(room);
    setPhase('waiting');
    setTargetLoading(true);

    try {
      const data = await apiFetch<{ items: { images?: { r2_url?: string; url?: string }[] }[] }>('/public-gallery?limit=10');
      const items = (data.items ?? []).filter(it => (it.images ?? []).length > 0);
      if (items.length > 0) {
        const pick = items[Math.floor(Math.random() * items.length)];
        const img = pick.images?.[0];
        setTargetImage(img?.r2_url ?? img?.url ?? null);
      }
    } catch { /* use placeholder */ }
    finally { setTargetLoading(false); }

    setTimeout(() => {
      setTimeLeft(room.timeLimit);
      setPhase('forging');
    }, 2500);
  }

  async function submitPrompt() {
    if (!promptText.trim()) return;
    setGenerating(true);
    await new Promise(r => setTimeout(r, 1800));
    setGenerating(false);
    setSubmitted(true);
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeout(() => {
      setPhase('judging');
      setTimeout(() => setPhase('results'), 2000);
    }, 1200);
  }

  function resetToLobby() {
    setPhase('lobby');
    setActiveRoom(null);
    setPromptText('');
    setSubmitted(false);
    setTargetImage(null);
    setTimeLeft(120);
  }

  const timerPct = activeRoom ? (timeLeft / activeRoom.timeLimit) * 100 : 0;
  const timerColor = timerPct > 50 ? '#10b981' : timerPct > 20 ? '#f6c043' : '#ef4444';

  return (
    <div className="min-h-screen" style={{ background: '#07101c' }}>
      <SiteNav />
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 35% at 50% 0%, rgba(239,68,68,0.07), transparent 60%)',
      }} />

      <div className="pt-[80px] max-w-5xl mx-auto px-4 md:px-8 pb-24">

        {/* ── LOBBY ── */}
        <AnimatePresence mode="wait">

          {phase === 'lobby' && (
            <motion.div key="lobby" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>

              {/* Hero */}
              <div className="text-center py-10">
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5"
                  style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}
                  animate={{ boxShadow: ['0 0 0px rgba(239,68,68,0)', '0 0 28px rgba(239,68,68,0.25)', '0 0 0px rgba(239,68,68,0)'] }}
                  transition={{ duration: 2.5, repeat: Infinity }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.8">
                    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </motion.div>
                <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#f8fafc', fontWeight: 700, marginBottom: 8 }}>
                  The Prompt <span style={{ color: '#ef4444' }}>Cage</span>
                </h1>
                <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em', maxWidth: 480, margin: '0 auto 6px' }}>
                  A target image is revealed. Every challenger must craft a prompt to recreate it as closely as possible.
                  The AI judges. The best match wins the prize pool.
                </p>
                <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.62rem', color: 'rgba(239,68,68,0.5)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  Prompt craft · Model choice · Speed · Winner takes all
                </p>
              </div>

              {/* How-it-works pills */}
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {[
                  { n: '01', text: 'Enter a room · pay the credit fee' },
                  { n: '02', text: 'See the target image when the match begins' },
                  { n: '03', text: 'Write your best recreating prompt' },
                  { n: '04', text: 'Pick your model · forge within the time limit' },
                  { n: '05', text: 'AI scores similarity · closest match wins the pool' },
                ].map(s => (
                  <div key={s.n} className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.55rem', color: 'rgba(239,68,68,0.5)' }}>{s.n}</span>
                    <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)' }}>{s.text}</span>
                  </div>
                ))}
              </div>

              {/* Rooms header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', color: '#f8fafc', letterSpacing: '0.1em' }}>Active Arenas</h2>
                  <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: 'rgba(255,255,255,0.2)', marginTop: 2 }}>
                    {MOCK_ROOMS.filter(r => r.status === 'waiting').length} open · {MOCK_ROOMS.filter(r => r.status === 'active').length} live
                  </p>
                </div>
                <motion.button
                  onClick={() => setShowCreate(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl"
                  style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', cursor: 'pointer' }}
                  whileHover={{ background: 'rgba(239,68,68,0.2)' }} whileTap={{ scale: 0.95 }}>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
                  Create Arena
                </motion.button>
              </div>

              {/* Room grid */}
              <div className="grid gap-3 md:grid-cols-2">
                {MOCK_ROOMS.map((room, i) => (
                  <motion.div key={room.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                    <RoomCard room={room} onJoin={joinRoom} />
                  </motion.div>
                ))}
              </div>

              {/* Monetization callout */}
              <motion.div className="mt-8 rounded-2xl p-5"
                style={{ background: 'linear-gradient(135deg, rgba(239,68,68,0.06), rgba(139,92,246,0.06))', border: '1px solid rgba(239,68,68,0.15)' }}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                <div className="flex items-center gap-2 mb-3">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="#f6c043"><path d="M12 2L9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z"/></svg>
                  <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(246,192,67,0.7)' }}>
                    Prize Pool Breakdown
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: '1st Place',       value: '60%', note: 'of pool', color: '#f6c043' },
                    { label: '2nd Place',       value: '25%', note: 'of pool', color: '#9ca3af' },
                    { label: 'Aether Platform', value: '10%', note: 'sustains the arena', color: '#ef4444' },
                    { label: 'Daily Free Match', value: '0',  note: 'credits · open to all', color: '#67e8f9' },
                  ].map(p => (
                    <div key={p.label} className="rounded-xl p-3 text-center"
                      style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${p.color}20` }}>
                      <div style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', color: p.color, marginBottom: 2 }}>{p.value}</div>
                      <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)', marginBottom: 2 }}>{p.label}</div>
                      <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.2)' }}>{p.note}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* ── WAITING ROOM ── */}
          {phase === 'waiting' && activeRoom && (
            <motion.div key="waiting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center">
              <motion.div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: `${activeRoom.accent}12`, border: `1px solid ${activeRoom.accent}30` }}
                animate={{ scale: [1, 1.06, 1], boxShadow: [`0 0 0 0 ${activeRoom.accent}00`, `0 0 0 12px ${activeRoom.accent}18`, `0 0 0 0 ${activeRoom.accent}00`] }}
                transition={{ duration: 1.6, repeat: Infinity }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={activeRoom.accent} strokeWidth="1.8">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </motion.div>
              <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.5rem', color: '#f8fafc', marginBottom: 8 }}>{activeRoom.name}</h2>
              <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', marginBottom: 32 }}>
                Gathering challengers… target image loading…
              </p>
              <div className="flex gap-2">
                {[0,1,2].map(i => (
                  <motion.div key={i} className="w-2 h-2 rounded-full"
                    style={{ background: activeRoom.accent }}
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} />
                ))}
              </div>
            </motion.div>
          )}

          {/* ── FORGING ── */}
          {phase === 'forging' && activeRoom && (
            <motion.div key="forging" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-6 pt-4">
                <div>
                  <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', color: '#f8fafc' }}>
                    {activeRoom.name}
                  </h2>
                  <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Study the target · craft the closest prompt
                  </p>
                </div>
                {/* Timer */}
                <div className="flex flex-col items-center gap-1">
                  <div className="relative w-12 h-12">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2.5" />
                      <motion.circle cx="18" cy="18" r="15.5" fill="none" stroke={timerColor} strokeWidth="2.5"
                        strokeDasharray={`${2 * Math.PI * 15.5}`}
                        strokeDashoffset={`${2 * Math.PI * 15.5 * (1 - timerPct / 100)}`}
                        strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.5s' }} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.7rem', color: timerColor }}>{timeLeft}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {/* Target image */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(239,68,68,0.6)' }}>
                      Target Image · Recreate This
                    </span>
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-square flex items-center justify-center"
                    style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.2)' }}>
                    {targetLoading ? (
                      <motion.div className="w-8 h-8 rounded-full border-2 border-t-transparent"
                        style={{ borderColor: 'rgba(239,68,68,0.4)', borderTopColor: '#ef4444' }}
                        animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} />
                    ) : targetImage ? (
                      <img src={targetImage} alt="Target" className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center p-8">
                        <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🎯</div>
                        <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.25)' }}>
                          {activeRoom.targetTheme}
                        </p>
                        <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: 'rgba(255,255,255,0.15)', marginTop: 4 }}>
                          Recreate this theme as faithfully as possible
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Forge panel */}
                <div className="flex flex-col gap-3">
                  <div>
                    <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>
                      Your Prompt
                    </span>
                    <textarea
                      value={promptText}
                      onChange={e => setPromptText(e.target.value)}
                      disabled={submitted}
                      placeholder="Describe the image as precisely as you can…"
                      className="w-full mt-1.5 rounded-xl p-3 resize-none outline-none"
                      style={{
                        height: 120, fontFamily: 'Outfit, sans-serif', fontSize: '0.72rem',
                        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
                        color: '#f8fafc', lineHeight: 1.6,
                      }}
                      onFocus={e => (e.target.style.borderColor = 'rgba(239,68,68,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                    />
                  </div>

                  <div>
                    <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>
                      Choose Model
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 mt-1.5">
                      {MODELS.map(m => (
                        <motion.button key={m.id} onClick={() => setSelectedModel(m)} disabled={submitted}
                          className="flex items-center justify-between p-2 rounded-xl"
                          style={{
                            background: selectedModel.id === m.id ? `${m.accent}14` : 'rgba(255,255,255,0.03)',
                            border: `1px solid ${selectedModel.id === m.id ? m.accent + '45' : 'rgba(255,255,255,0.07)'}`,
                            cursor: submitted ? 'not-allowed' : 'pointer',
                          }}
                          whileHover={!submitted ? { background: `${m.accent}0e` } : {}}>
                          <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: selectedModel.id === m.id ? m.accent : 'rgba(255,255,255,0.4)' }}>
                            {m.name}
                          </span>
                          <div className="flex items-center gap-0.5">
                            <svg width="7" height="7" viewBox="0 0 24 24" fill="#f6c043"><path d="M12 2L9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z"/></svg>
                            <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.55rem', color: '#f6c043' }}>{m.cost}</span>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl px-3 py-2"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                    <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)' }}>
                      Your balance: <span style={{ color: '#f6c043', fontFamily: 'Cinzel, serif' }}>{credits}</span> credits
                    </span>
                    <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)' }}>
                      Cost: <span style={{ color: selectedModel.accent, fontFamily: 'Cinzel, serif' }}>{selectedModel.cost}</span>
                    </span>
                  </div>

                  <motion.button
                    onClick={submitPrompt}
                    disabled={!promptText.trim() || submitted || generating}
                    className="w-full py-3 rounded-xl flex items-center justify-center gap-2"
                    style={{
                      fontFamily: 'Outfit, sans-serif', fontSize: '0.7rem', fontWeight: 700,
                      letterSpacing: '0.14em', textTransform: 'uppercase', cursor: !promptText.trim() || submitted ? 'not-allowed' : 'pointer',
                      background: submitted ? 'rgba(16,185,129,0.1)' : !promptText.trim() ? 'rgba(255,255,255,0.04)' : 'rgba(239,68,68,0.18)',
                      border: `1px solid ${submitted ? 'rgba(16,185,129,0.3)' : !promptText.trim() ? 'rgba(255,255,255,0.07)' : 'rgba(239,68,68,0.4)'}`,
                      color: submitted ? '#10b981' : !promptText.trim() ? 'rgba(255,255,255,0.2)' : '#f87171',
                    }}
                    whileHover={!submitted && promptText.trim() ? { background: 'rgba(239,68,68,0.28)' } : {}}
                    whileTap={!submitted && promptText.trim() ? { scale: 0.97 } : {}}>
                    {generating ? (
                      <>
                        <motion.div className="w-3.5 h-3.5 rounded-full border-2 border-t-transparent"
                          style={{ borderColor: 'rgba(248,113,113,0.4)', borderTopColor: '#f87171' }}
                          animate={{ rotate: 360 }} transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }} />
                        Forging…
                      </>
                    ) : submitted ? '✓ Submitted — awaiting results' : 'Submit to the Cage'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── JUDGING ── */}
          {phase === 'judging' && (
            <motion.div key="judging" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center">
              <motion.div className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                style={{ background: 'rgba(246,192,67,0.1)', border: '1px solid rgba(246,192,67,0.3)' }}
                animate={{ rotate: 360 }} transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f6c043" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
                </svg>
              </motion.div>
              <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.5rem', color: '#f8fafc', marginBottom: 8 }}>AI is Judging…</h2>
              <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)' }}>
                Calculating visual similarity scores across all submissions
              </p>
            </motion.div>
          )}

          {/* ── RESULTS ── */}
          {phase === 'results' && (
            <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="text-center mb-8 pt-4">
                <motion.div style={{ fontSize: '3rem', marginBottom: 8 }}
                  animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 0.5, delay: 0.3 }}>🏆</motion.div>
                <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.6rem', color: '#f6c043', marginBottom: 4 }}>
                  Match Complete
                </h2>
                <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {activeRoom?.name} · Final Standings
                </p>
              </div>

              <div className="space-y-3 mb-8">
                {MOCK_RESULTS.map((s, i) => (
                  <motion.div key={s.player}
                    className="flex items-center gap-4 p-4 rounded-2xl"
                    style={{ background: s.isWinner ? 'rgba(246,192,67,0.06)' : 'rgba(255,255,255,0.03)', border: s.isWinner ? '1px solid rgba(246,192,67,0.25)' : '1px solid rgba(255,255,255,0.07)' }}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }}>
                    <span style={{ fontFamily: 'Cinzel, serif', fontSize: '1.4rem', width: 32 }}>
                      {['🥇', '🥈', '🥉'][i]}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', color: s.isWinner ? '#f6c043' : '#f8fafc' }}>
                          {s.player}
                        </span>
                        {s.isWinner && (
                          <span className="px-2 py-0.5 rounded-full"
                            style={{ background: 'rgba(246,192,67,0.15)', border: '1px solid rgba(246,192,67,0.3)', fontFamily: 'Outfit, sans-serif', fontSize: '0.48rem', color: '#f6c043', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                            Winner · +{(activeRoom?.prize ?? 0) * 0.6 | 0} credits
                          </span>
                        )}
                      </div>
                      <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)', lineHeight: 1.4 }}>
                        "{s.prompt.slice(0, 90)}{s.prompt.length > 90 ? '…' : ''}"
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div style={{ fontFamily: 'Cinzel, serif', fontSize: '1.3rem', color: s.score > 90 ? '#10b981' : s.score > 75 ? '#f6c043' : '#9ca3af' }}>
                        {s.score}
                      </div>
                      <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        Similarity %
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex gap-3 justify-center">
                <motion.button onClick={resetToLobby}
                  className="px-6 py-2.5 rounded-xl"
                  style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', cursor: 'pointer' }}
                  whileHover={{ background: 'rgba(239,68,68,0.2)' }} whileTap={{ scale: 0.95 }}>
                  Back to Lobby
                </motion.button>
                <motion.button onClick={() => navigate('/forge')}
                  className="px-6 py-2.5 rounded-xl"
                  style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)', color: '#10b981', cursor: 'pointer' }}
                  whileHover={{ background: 'rgba(16,185,129,0.2)' }} whileTap={{ scale: 0.95 }}>
                  Open the Forge
                </motion.button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Create Room Modal */}
      <AnimatePresence>
        {showCreate && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(14px)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowCreate(false)}>
            <motion.div className="w-full max-w-md rounded-2xl p-6"
              style={{ background: '#0a1122', border: '1px solid rgba(239,68,68,0.2)', boxShadow: '0 24px 64px rgba(0,0,0,0.7)' }}
              initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 20 }}
              onClick={e => e.stopPropagation()}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                </div>
                <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', color: '#f8fafc' }}>Create a New Arena</h3>
              </div>

              <div className="space-y-3">
                <div>
                  <label style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>
                    Arena Name
                  </label>
                  <input value={createName} onChange={e => setCreateName(e.target.value)} placeholder="e.g. The Neon Labyrinth"
                    className="w-full mt-1 px-3 py-2 rounded-xl outline-none"
                    style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.75rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#f8fafc' }}
                    onFocus={e => (e.target.style.borderColor = 'rgba(239,68,68,0.4)')}
                    onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>
                      Entry Fee (credits)
                    </label>
                    <input type="number" value={createFee} onChange={e => setCreateFee(Number(e.target.value))} min={0} max={500}
                      className="w-full mt-1 px-3 py-2 rounded-xl outline-none"
                      style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#f6c043' }}
                      onFocus={e => (e.target.style.borderColor = 'rgba(246,192,67,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')} />
                  </div>
                  <div>
                    <label style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>
                      Time Limit (seconds)
                    </label>
                    <input type="number" value={createTime} onChange={e => setCreateTime(Number(e.target.value))} min={30} max={300} step={15}
                      className="w-full mt-1 px-3 py-2 rounded-xl outline-none"
                      style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#f8fafc' }}
                      onFocus={e => (e.target.style.borderColor = 'rgba(255,255,255,0.3)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')} />
                  </div>
                </div>
                {createFee > 0 && (
                  <div className="rounded-xl px-3 py-2.5" style={{ background: 'rgba(246,192,67,0.05)', border: '1px solid rgba(246,192,67,0.15)' }}>
                    <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.35)' }}>
                      With 6 players: prize pool = <span style={{ color: '#f6c043', fontFamily: 'Cinzel, serif' }}>{createFee * 6}</span> credits ·
                      winner takes <span style={{ color: '#f6c043', fontFamily: 'Cinzel, serif' }}>{Math.floor(createFee * 6 * 0.6)}</span>
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-5">
                <motion.button onClick={() => setShowCreate(false)}
                  className="flex-1 py-2.5 rounded-xl"
                  style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.3)', cursor: 'pointer' }}
                  whileHover={{ background: 'rgba(255,255,255,0.08)' }}>
                  Cancel
                </motion.button>
                <motion.button
                  onClick={() => { setShowCreate(false); joinRoom({ id: 'new', name: createName || 'My Arena', host: 'You', players: 1, maxPlayers: 6, entryFee: createFee, prize: createFee * 6 * 0.85, timeLimit: createTime, status: 'waiting', targetTheme: 'Open Theme', accent: '#ef4444' }); }}
                  className="flex-1 py-2.5 rounded-xl"
                  style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.35)', color: '#f87171', cursor: 'pointer' }}
                  whileHover={{ background: 'rgba(239,68,68,0.25)' }} whileTap={{ scale: 0.95 }}>
                  Launch Arena
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
