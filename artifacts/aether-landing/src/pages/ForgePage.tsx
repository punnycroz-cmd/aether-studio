import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteNav } from '../components/SiteNav';

const MODELS = [
  'Aether Synthesis v4.2',
  'Ghibli Cinematic',
  'Epic Concept Art',
  'Flux Realism',
  'Gothic Ink',
  'Hyper Anime',
  'Fantasy Epic',
  'Fur & Fauna',
  'Glitch Core',
];

const MATRIX_MODELS = [
  'Aether Synthesis v4.2',
  'Ghibli Cinematic',
  'Epic Concept Art',
  'Flux Realism',
  'Gothic Ink',
  'Hyper Anime',
];

const ASPECT_RATIOS = [
  { label: '1:1',  w: 14, h: 14 },
  { label: '4:3',  w: 18, h: 13 },
  { label: '16:9', w: 20, h: 11 },
  { label: '9:16', w: 11, h: 18 },
  { label: '21:9', w: 22, h: 9  },
];

const SAMPLE_OUTPUTS = [
  'gallery-landscape.png',
  'gallery-portrait.png',
  'gallery-architectural.png',
  'vault-gallery.png',
];

const ORACLE_PROMPTS = [
  'A crystalline sorceress floating above an ancient library, emerald spell light cascading through stained glass, ultra-detailed anime, 8k',
  'Misty mountain valley with floating ruins, ancient runes glowing amber, cinematic fantasy, volumetric light',
  'A lone wanderer on a starlit bridge over a void, paper lanterns drifting upward, melancholic watercolor anime',
  'Enchanted forest glade with bioluminescent fireflies, moonlit stone altar, magical realism, masterpiece',
  'Celestial dragon coiled around a crumbling obsidian tower, aurora borealis, epic fantasy digital painting',
  'A small witch reading by candlelight in a tower full of floating books, cozy anime, warm amber tones',
  'Vast underground cavern city lit by glowing crystals, gondola boats on dark water, Studio Ghibli style',
  'Time-worn goddess statue in a flooded temple, lotus flowers, morning mist, cinematic',
  'A girl with silver hair playing violin on a cloud, stars falling as musical notes, dreamlike anime',
  'Ancient sea serpent rising from stormy waters, lighthouse in the distance, dark fantasy oil painting',
  'Portal to another realm inside a library, golden light, orbiting books, magical realism',
  'Snow leopard spirit guardian protecting a mountain shrine, ethereal glow, hyper-detailed',
  'Phantom orchestra in an abandoned grand theater, spectral musicians, gothic atmosphere, dramatic',
  'Cherry blossom tree growing from an ancient sword in stone, magical pink petals, sunrise light',
  'Clockwork sky-city suspended in clouds, steampunk meets fantasy, aerial view, intricate details',
];

export function ForgePage() {
  const [realm, setRealm]         = useState<'day' | 'star'>('day');
  const [model, setModel]         = useState('Aether Synthesis v4.2');
  const [aspect, setAspect]       = useState('1:1');
  const [count, setCount]         = useState('4');
  const [quality, setQuality]     = useState('Fast');
  const [prompt, setPrompt]       = useState('');
  const [negPrompt, setNegPrompt] = useState('');
  const [seed, setSeed]           = useState('');
  const [isGenerating, setIsGenerating]   = useState(false);
  const [generated, setGenerated]         = useState(false);
  const [matrixMode, setMatrixMode]       = useState(false);
  const [matrixSlots, setMatrixSlots]     = useState<boolean[]>(new Array(6).fill(false));
  const [oraclePulse, setOraclePulse]     = useState(false);

  const accent     = realm === 'day' ? '#10b981' : '#8b5cf6';
  const accentGlow = realm === 'day' ? 'rgba(16,185,129,0.26)' : 'rgba(139,92,246,0.26)';
  const border     = realm === 'day' ? 'rgba(16,185,129,0.22)' : 'rgba(139,92,246,0.22)';

  useEffect(() => {
    const stored = sessionStorage.getItem('forgePrompt');
    if (stored) { setPrompt(stored); sessionStorage.removeItem('forgePrompt'); }
  }, []);

  function consultOracle() {
    const pick = ORACLE_PROMPTS[Math.floor(Math.random() * ORACLE_PROMPTS.length)];
    setPrompt(pick);
    setOraclePulse(true);
    setTimeout(() => setOraclePulse(false), 600);
  }

  function manifest() {
    if (isGenerating) return;
    setGenerated(false);
    setIsGenerating(true);
    setTimeout(() => { setIsGenerating(false); setGenerated(true); }, 2400);
  }

  function matrixCast() {
    if (isGenerating) return;
    setMatrixMode(true);
    setGenerated(false);
    setMatrixSlots(new Array(6).fill(false));
    setIsGenerating(true);
    MATRIX_MODELS.forEach((_, i) => {
      setTimeout(() => {
        setMatrixSlots((prev) => { const next = [...prev]; next[i] = true; return next; });
      }, 600 + i * 350);
    });
    setTimeout(() => { setIsGenerating(false); setGenerated(true); }, 600 + 6 * 350 + 200);
  }

  const outputCount = Number(count) || 4;
  const outputs = SAMPLE_OUTPUTS.slice(0, Math.min(outputCount, 4));

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#07101c' }}>
      <SiteNav />

      {/* Page glow */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: realm === 'day'
          ? 'radial-gradient(ellipse 55% 45% at 12% 40%, rgba(16,185,129,0.08), transparent 70%)'
          : 'radial-gradient(ellipse 55% 45% at 12% 40%, rgba(139,92,246,0.10), transparent 70%)',
        transition: 'background 0.8s',
      }} />

      <div className="flex-1 flex items-start pt-[64px]" style={{ minHeight: '100svh' }}>

        {/* ── SIDEBAR ── */}
        <div
          className="flex-shrink-0 h-[calc(100svh-64px)] sticky top-[64px] flex flex-col"
          style={{
            width: 'clamp(270px, 26vw, 380px)',
            background: 'rgba(7,13,26,0.95)',
            backdropFilter: 'blur(20px)',
            borderRight: `1px solid ${border}`,
            boxShadow: `6px 0 40px ${accentGlow}`,
            transition: 'border-color 0.5s, box-shadow 0.5s',
          }}
        >
          {/* Header */}
          <div className="px-6 py-4 flex items-center gap-3" style={{ borderBottom: `1px solid ${border}` }}>
            <motion.div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: accent }}
              animate={{ boxShadow: [`0 0 5px ${accent}`, `0 0 16px ${accent}`, `0 0 5px ${accent}`] }}
              transition={{ duration: 2, repeat: Infinity }} />
            <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.95rem', color: '#f8fafc', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
              The Forge
            </h1>
            <div className="ml-auto flex items-center gap-2">
              <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.22)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                v4.2
              </span>
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#10b981' }} />
            </div>
          </div>

          {/* Controls */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">

            {/* Realm */}
            <Field label="Dimensional Realm">
              <div className="flex p-1 rounded-xl" style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.05)' }}>
                {(['day', 'star'] as const).map((r) => {
                  const col = r === 'day' ? '#10b981' : '#8b5cf6';
                  const on  = realm === r;
                  return (
                    <button key={r} onClick={() => { setRealm(r); setGenerated(false); setMatrixSlots(new Array(6).fill(false)); }}
                      className="flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300"
                      style={{ fontFamily: 'Outfit, sans-serif', background: on ? `${col}20` : 'transparent', color: on ? col : 'rgba(255,255,255,0.28)', border: on ? `1px solid ${col}48` : '1px solid transparent' }}>
                      {r === 'day' ? 'Day Realm' : 'Star Realm'}
                    </button>
                  );
                })}
              </div>
            </Field>

            {/* Incantation + Oracle */}
            <div>
              <label style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.22em', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="flex items-center gap-1.5" style={{ color: 'rgba(246,196,67,0.65)' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: accent, boxShadow: `0 0 6px ${accent}`, display: 'inline-block' }} />
                  The Incantation
                </span>
                <motion.button
                  onClick={consultOracle}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg"
                  style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: oraclePulse ? '#f6c043' : 'rgba(246,196,67,0.45)', background: oraclePulse ? 'rgba(246,196,67,0.12)' : 'rgba(246,196,67,0.06)', border: '1px solid rgba(246,196,67,0.18)', letterSpacing: '0.15em', cursor: 'pointer', transition: 'all 0.2s' }}
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  title="Consult the Oracle — suggests an inspiring prompt"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="m13 3-1.5 5H7l4 3-1.5 5L13 13l3.5 3-1.5-5 4-3h-4.5L13 3z"/></svg>
                  Oracle
                </motion.button>
              </label>
              <motion.textarea
                rows={4} value={prompt} onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the masterpiece you wish to manifest…"
                className="w-full resize-none rounded-xl p-3.5 text-sm outline-none"
                animate={oraclePulse ? { boxShadow: [`0 0 0 2px ${accent}55`, '0 0 0 0px transparent'] } : {}}
                transition={{ duration: 0.5 }}
                style={{ fontFamily: 'Outfit, sans-serif', background: 'rgba(255,255,255,0.04)', border: `1px solid ${prompt ? accent + '55' : 'rgba(255,255,255,0.07)'}`, color: '#f8fafc', lineHeight: 1.65, transition: 'border-color 0.3s' }}
              />
            </div>

            {/* Wards */}
            <Field label="Wards (Exclusions)" labelColor="rgba(248,113,113,0.5)" dotColor="#ef4444" dotBorder="rgba(239,68,68,0.35)" dot>
              <textarea rows={2} value={negPrompt} onChange={(e) => setNegPrompt(e.target.value)}
                placeholder="Elements to banish from the vision…"
                className="w-full resize-none rounded-xl p-3 outline-none"
                style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(248,250,252,0.48)', lineHeight: 1.5 }} />
            </Field>

            {/* Engine */}
            <Field label="Casting Engine">
              <GlassSelect value={model} onChange={setModel}>
                {MODELS.map((m) => <option key={m} value={m} style={{ background: '#070e1a' }}>{m}</option>)}
              </GlassSelect>
            </Field>

            {/* Canvas Dimensions */}
            <Field label="Canvas Dimensions">
              <div className="flex gap-2 flex-wrap">
                {ASPECT_RATIOS.map((ar) => (
                  <button key={ar.label} onClick={() => setAspect(ar.label)}
                    className="flex flex-col items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-200"
                    style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', letterSpacing: '0.1em', background: aspect === ar.label ? `${accent}1c` : 'rgba(255,255,255,0.04)', border: `1px solid ${aspect === ar.label ? accent + '55' : 'rgba(255,255,255,0.07)'}`, color: aspect === ar.label ? accent : 'rgba(255,255,255,0.36)' }}>
                    <div style={{ width: ar.w * 0.85, height: ar.h * 0.85, border: '1.5px solid currentColor', borderRadius: 2 }} />
                    {ar.label}
                  </button>
                ))}
              </div>
            </Field>

            {/* Count + Quality */}
            <div className="grid grid-cols-2 gap-3">
              <Field label="Batch Size">
                <GlassSelect value={count} onChange={(v) => { setCount(v); setGenerated(false); }}>
                  {['1', '2', '4'].map((n) => <option key={n} value={n} style={{ background: '#070e1a' }}>{n} {n === '1' ? 'vision' : 'visions'}</option>)}
                </GlassSelect>
              </Field>
              <Field label="Quality">
                <GlassSelect value={quality} onChange={setQuality}>
                  {['Standard', 'High-Res'].map((q) => <option key={q} value={q} style={{ background: '#070e1a' }}>{q}</option>)}
                </GlassSelect>
              </Field>
            </div>

            {/* Seed */}
            <Field label="Magic Seed" labelColor="rgba(255,255,255,0.22)">
              <input type="number" value={seed} onChange={(e) => setSeed(e.target.value)}
                placeholder="Optional — leave empty for random…"
                className="w-full rounded-xl px-4 h-10 outline-none"
                style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(248,250,252,0.48)' }} />
            </Field>
          </div>

          {/* Footer buttons */}
          <div className="px-5 py-4 space-y-2.5" style={{ borderTop: `1px solid ${border}` }}>
            {/* Matrix Cast */}
            <motion.button onClick={matrixCast} disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2 rounded-xl font-bold uppercase tracking-widest"
              style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.62rem', height: 40, background: 'transparent', border: `1px solid ${accent}55`, color: accent, cursor: isGenerating ? 'not-allowed' : 'pointer', opacity: isGenerating ? 0.5 : 1, transition: 'all 0.3s' }}
              whileHover={!isGenerating ? { background: `${accent}12` } : {}}
              whileTap={!isGenerating ? { scale: 0.98 } : {}}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
              Matrix Cast — All Models
            </motion.button>

            {/* Manifest */}
            <motion.button onClick={manifest} disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2.5 rounded-xl font-bold uppercase tracking-widest text-white"
              style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.72rem', height: 52, background: isGenerating ? 'rgba(255,255,255,0.05)' : `linear-gradient(135deg,${accent},${accent}bb)`, boxShadow: isGenerating ? 'none' : `0 0 36px ${accentGlow}`, cursor: isGenerating ? 'not-allowed' : 'pointer', transition: 'background 0.4s, box-shadow 0.4s' }}
              whileHover={!isGenerating ? { scale: 1.02 } : {}}
              whileTap={!isGenerating ? { scale: 0.97 } : {}}>
              {isGenerating ? (
                <>
                  <motion.div className="w-4 h-4 border-2 rounded-full"
                    style={{ borderColor: `${accent} transparent transparent transparent` }}
                    animate={{ rotate: 360 }} transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }} />
                  Weaving the Aether…
                </>
              ) : (
                <>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83" />
                  </svg>
                  Manifest Vision
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* ── OUTPUT AREA ── */}
        <div className="flex-1 min-w-0 h-[calc(100svh-64px)] overflow-y-auto p-6 md:p-8">

          {/* Output header */}
          <div className="flex items-center gap-4 mb-6">
            <div style={{ height: 1, flex: 1, background: `linear-gradient(90deg,${accent}44,transparent)`, transition: 'background 0.5s' }} />
            <div className="flex items-center gap-2">
              <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.68rem', color: 'rgba(255,255,255,0.28)', letterSpacing: '0.28em', textTransform: 'uppercase' }}>
                {matrixMode && (isGenerating || generated) ? 'Matrix Cast — All Models' : 'Manifestations'}
              </span>
              {matrixMode && (isGenerating || generated) && (
                <motion.button onClick={() => { setMatrixMode(false); setGenerated(false); setMatrixSlots(new Array(6).fill(false)); }}
                  className="text-xs px-2 py-0.5 rounded-lg"
                  style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}>
                  ✕ Exit Matrix
                </motion.button>
              )}
            </div>
            <div style={{ height: 1, flex: 1, background: `linear-gradient(270deg,${accent}44,transparent)`, transition: 'background 0.5s' }} />
          </div>

          {/* NORMAL Grid */}
          <AnimatePresence mode="wait">
            {!matrixMode && (
              <motion.div key="normal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className={`grid gap-4 ${outputCount <= 2 ? 'grid-cols-2' : 'grid-cols-2'}`}>
                {Array.from({ length: Math.min(outputCount, 4) }).map((_, i) => (
                  <OutputSlot key={i} index={i} isGenerating={isGenerating} generated={generated}
                    src={outputs[i]} aspect={aspect} accent={accent} />
                ))}
              </motion.div>
            )}

            {/* MATRIX Grid */}
            {matrixMode && (
              <motion.div key="matrix" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {MATRIX_MODELS.map((mName, i) => (
                  <div key={mName} className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <motion.div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: accent }}
                        animate={matrixSlots[i] ? { scale: [1, 1.5, 1] } : {}}
                        transition={{ duration: 0.4 }} />
                      <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: matrixSlots[i] ? accent : 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', transition: 'color 0.4s', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {mName}
                      </span>
                    </div>
                    <OutputSlot index={i} isGenerating={isGenerating && !matrixSlots[i]}
                      generated={matrixSlots[i]} src={SAMPLE_OUTPUTS[i % SAMPLE_OUTPUTS.length]}
                      aspect="4:3" accent={accent} compact />
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {generated && !isGenerating && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="text-center mt-8"
              style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.62rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.14em' }}>
              {matrixMode
                ? `${MATRIX_MODELS.length} models conjured simultaneously — sign up to run Matrix Cast on your own prompts`
                : 'Sample visions — sign up to conjure your own masterpiece'}
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
}

function OutputSlot({ index, isGenerating, generated, src, aspect, accent, compact = false }: {
  index: number; isGenerating: boolean; generated: boolean; src?: string;
  aspect: string; accent: string; compact?: boolean;
}) {
  const ar = aspect === '9:16' ? '3/4' : aspect === '21:9' ? '21/9' : '4/3';
  return (
    <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: compact ? '4/3' : ar }}>
      <AnimatePresence>
        {!generated && !isGenerating && (
          <motion.div className="absolute inset-0 flex flex-col items-center justify-center gap-2"
            style={{ background: 'rgba(255,255,255,0.022)', border: '1px solid rgba(255,255,255,0.055)' }}
            exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: `${accent}12`, border: `1px solid ${accent}25` }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="1.8" opacity="0.4">
                <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" />
              </svg>
            </div>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.16)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Awaiting Vision</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isGenerating && (
          <motion.div className="absolute inset-0 overflow-hidden"
            style={{ background: 'rgba(7,14,26,0.94)', border: `1px solid ${accent}28` }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="absolute inset-0"
              style={{ background: `linear-gradient(110deg,transparent 15%,${accent}12 50%,transparent 85%)` }}
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear', delay: index * 0.18 }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span style={{ fontFamily: 'Cinzel, serif', fontSize: compact ? '0.52rem' : '0.6rem', color: accent, letterSpacing: '0.3em', textTransform: 'uppercase' }}
                animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.2 }}>
                Conjuring…
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {generated && src && (
          <motion.div className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: index * 0.18, ease: [0.16, 1, 0.3, 1] }}>
            <img src={`${import.meta.env.BASE_URL}assets/${src}`} className="w-full h-full object-cover" alt="" />
            {!compact && (['top-2 left-2 border-t-2 border-l-2','top-2 right-2 border-t-2 border-r-2','bottom-2 left-2 border-b-2 border-l-2','bottom-2 right-2 border-b-2 border-r-2'] as const).map((cls, ci) => (
              <div key={ci} className={`absolute w-4 h-4 pointer-events-none ${cls}`} style={{ borderColor: accent }} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, labelColor, accent, dot, dotColor, dotBorder, children }: {
  label: string; labelColor?: string; accent?: string; dot?: boolean; dotColor?: string; dotBorder?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.62rem', color: labelColor ?? 'rgba(246,196,67,0.62)', textTransform: 'uppercase', letterSpacing: '0.22em', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
        {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor ?? accent ?? '#10b981', boxShadow: `0 0 6px ${dotColor ?? accent ?? '#10b981'}`, display: 'inline-block', border: dotBorder ? `1px solid ${dotBorder}` : undefined }} />}
        {label}
      </label>
      {children}
    </div>
  );
}

function GlassSelect({ value, onChange, children }: { value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl px-4 h-10 outline-none appearance-none cursor-pointer"
      style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', color: '#f8fafc' }}>
      {children}
    </select>
  );
}
