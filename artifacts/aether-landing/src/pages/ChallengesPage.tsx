import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { SiteNav } from '../components/SiteNav';
import { useAuth } from '../hooks/useAuth';

interface Challenge {
  id: string;
  title: string;
  theme: string;
  description: string;
  prompt_seed: string;
  deadline: Date;
  submissions: number;
  prize: string;
  accent: string;
  glow: string;
  tags: string[];
  icon: string;
}

const CHALLENGES: Challenge[] = [
  {
    id: 'c1',
    title: 'The Shattered Realm',
    theme: 'Epic Fantasy',
    description: 'Manifest a world torn between two dimensions — where the veil between realms has shattered and light bleeds into shadow. Show the beauty in the fracture.',
    prompt_seed: 'a shattered dimensional rift where two worlds collide, one of emerald forests and one of purple void, dramatic fantasy landscape, ultra-detailed',
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    submissions: 247,
    prize: '500 Aether Credits',
    accent: '#10b981',
    glow: 'rgba(16,185,129,0.25)',
    tags: ['fantasy', 'landscape', 'dramatic'],
    icon: '⚡',
  },
  {
    id: 'c2',
    title: 'Neon Shrine',
    theme: 'Cyberpunk Spirituality',
    description: 'A sacred space in the age of circuits — where the ancient and the electric coexist. Temple, shrine, or altar bathed in neon glow.',
    prompt_seed: 'cyberpunk shrine with neon lights and traditional architecture, prayer offerings, rain-slicked streets, cinematic lighting, 8k',
    deadline: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
    submissions: 183,
    prize: '300 Aether Credits',
    accent: '#8b5cf6',
    glow: 'rgba(139,92,246,0.25)',
    tags: ['cyberpunk', 'architecture', 'neon'],
    icon: '🏮',
  },
  {
    id: 'c3',
    title: 'The Last Garden',
    theme: 'Post-Apocalyptic Nature',
    description: 'Nature reclaims what humanity abandoned. A garden of impossible beauty thriving in the ruins of civilization — serene, haunting, alive.',
    prompt_seed: 'overgrown post-apocalyptic garden, nature reclaiming ruins, flowering vines on crumbling architecture, golden hour light, peaceful solitude',
    deadline: new Date(Date.now() + 19 * 24 * 60 * 60 * 1000),
    submissions: 94,
    prize: '200 Aether Credits',
    accent: '#f6c043',
    glow: 'rgba(246,192,67,0.25)',
    tags: ['nature', 'ruins', 'peaceful'],
    icon: '🌿',
  },
];

function Countdown({ deadline }: { deadline: Date }) {
  const [remaining, setRemaining] = useState('');
  useEffect(() => {
    function update() {
      const ms = deadline.getTime() - Date.now();
      if (ms <= 0) { setRemaining('Ended'); return; }
      const d = Math.floor(ms / 86400000);
      const h = Math.floor((ms % 86400000) / 3600000);
      const m = Math.floor((ms % 3600000) / 60000);
      setRemaining(`${d}d ${h}h ${m}m`);
    }
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, [deadline]);
  return <>{remaining}</>;
}

export function ChallengesPage() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [entered, setEntered] = useState<Set<string>>(() => {
    try { return new Set(JSON.parse(localStorage.getItem('aether_challenge_entries') ?? '[]')); }
    catch { return new Set(); }
  });

  function enterChallenge(challenge: Challenge) {
    sessionStorage.setItem('forgePrompt', challenge.prompt_seed);
    setEntered(prev => {
      const next = new Set(prev);
      next.add(challenge.id);
      localStorage.setItem('aether_challenge_entries', JSON.stringify([...next]));
      return next;
    });
    navigate('/forge');
  }

  return (
    <div className="min-h-screen" style={{ background: '#07101c' }}>
      <SiteNav />

      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(139,92,246,0.08), transparent 70%)',
      }} />

      <div className="pt-[80px] px-6 md:px-12 max-w-5xl mx-auto pb-20">

        {/* Header */}
        <motion.div className="text-center py-12"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="flex items-center justify-center gap-3 mb-3">
            <div style={{ height: 1, width: 60, background: 'linear-gradient(90deg,transparent,rgba(139,92,246,0.5))' }} />
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', letterSpacing: '0.3em', color: 'rgba(139,92,246,0.7)', textTransform: 'uppercase' }}>Grand Trials</span>
            <div style={{ height: 1, width: 60, background: 'linear-gradient(270deg,transparent,rgba(139,92,246,0.5))' }} />
          </div>
          <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem,4vw,2.8rem)', color: '#f8fafc', letterSpacing: '0.12em' }}>
            The Grand <span style={{ color: '#8b5cf6' }}>Trials</span>
          </h1>
          <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.9rem', color: 'rgba(248,250,252,0.38)', marginTop: 10, letterSpacing: '0.05em' }}>
            Weekly challenges · Forge your vision · Earn Aether Credits
          </p>
        </motion.div>

        {/* Active challenges */}
        <div className="space-y-6">
          {CHALLENGES.map((ch, i) => (
            <motion.div key={ch.id}
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.025)', border: `1px solid ${ch.accent}28`, backdropFilter: 'blur(12px)' }}>

              <div className="p-6 md:p-8">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="text-3xl flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ background: `${ch.accent}14`, border: `1px solid ${ch.accent}30` }}>
                    {ch.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span style={{ fontFamily: 'Cinzel, serif', fontSize: '1.15rem', color: '#f8fafc', letterSpacing: '0.08em' }}>
                        {ch.title}
                      </span>
                      <span className="px-2 py-0.5 rounded-full"
                        style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', letterSpacing: '0.18em', textTransform: 'uppercase', background: `${ch.accent}18`, color: ch.accent, border: `1px solid ${ch.accent}30` }}>
                        {ch.theme}
                      </span>
                      {entered.has(ch.id) && (
                        <span className="px-2 py-0.5 rounded-full"
                          style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', letterSpacing: '0.18em', textTransform: 'uppercase', background: 'rgba(16,185,129,0.12)', color: '#10b981', border: '1px solid rgba(16,185,129,0.3)' }}>
                          ✓ Entered
                        </span>
                      )}
                    </div>
                    <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.85rem', color: 'rgba(248,250,252,0.5)', lineHeight: 1.65, marginBottom: 16 }}>
                      {ch.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {ch.tags.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded-lg"
                          style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.28)', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                          #{t}
                        </span>
                      ))}
                    </div>

                    {/* Stats row */}
                    <div className="flex flex-wrap items-center gap-5">
                      <div>
                        <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.22)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 2 }}>Ends In</div>
                        <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', color: ch.accent }}>
                          <Countdown deadline={ch.deadline} />
                        </div>
                      </div>
                      <div>
                        <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.22)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 2 }}>Submissions</div>
                        <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', color: '#f8fafc' }}>{ch.submissions.toLocaleString()}</div>
                      </div>
                      <div>
                        <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.22)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 2 }}>Prize</div>
                        <div style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', color: '#f6c043' }}>{ch.prize}</div>
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex-shrink-0 hidden md:block">
                    <motion.button
                      onClick={() => user ? enterChallenge(ch) : navigate('/forge')}
                      className="px-6 py-3 rounded-xl font-bold uppercase tracking-widest text-white"
                      style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.65rem', background: `linear-gradient(135deg,${ch.accent},${ch.accent}99)`, boxShadow: `0 0 24px ${ch.glow}`, cursor: 'pointer' }}
                      whileHover={{ scale: 1.04, boxShadow: `0 0 36px ${ch.glow}` }}
                      whileTap={{ scale: 0.96 }}>
                      {entered.has(ch.id) ? 'Forge Again' : 'Enter Trial'}
                    </motion.button>
                  </div>
                </div>

                {/* Mobile CTA */}
                <div className="mt-4 md:hidden">
                  <motion.button
                    onClick={() => user ? enterChallenge(ch) : navigate('/forge')}
                    className="w-full py-3 rounded-xl font-bold uppercase tracking-widest text-white"
                    style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.65rem', background: `linear-gradient(135deg,${ch.accent},${ch.accent}99)`, boxShadow: `0 0 24px ${ch.glow}` }}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
                    {entered.has(ch.id) ? 'Forge Again' : 'Enter Trial'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Past winners teaser */}
        <motion.div className="mt-12 text-center py-10 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <p style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.18em' }}>
            Hall of Champions — Coming Soon
          </p>
          <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.15)', marginTop: 8, letterSpacing: '0.05em' }}>
            Past winners will be enshrined here for all of eternity
          </p>
        </motion.div>
      </div>
    </div>
  );
}
