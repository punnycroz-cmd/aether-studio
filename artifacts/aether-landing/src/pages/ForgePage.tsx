import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteNav } from '../components/SiteNav';

const MODELS = ['Ani', 'Aura', 'Evo', 'Flux1 D', 'Gen', 'Gothic', 'Hyper CGI', 'Realism', 'Fur', 'Glitch'];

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

export function ForgePage() {
  const [realm, setRealm]     = useState<'day' | 'star'>('day');
  const [model, setModel]     = useState('Ani');
  const [aspect, setAspect]   = useState('1:1');
  const [count, setCount]     = useState('4');
  const [quality, setQuality] = useState('Fast');
  const [prompt, setPrompt]   = useState('');
  const [negPrompt, setNegPrompt] = useState('');
  const [seed, setSeed]       = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated]       = useState(false);

  const accent     = realm === 'day' ? '#10b981' : '#8b5cf6';
  const accentGlow = realm === 'day' ? 'rgba(16,185,129,0.28)' : 'rgba(139,92,246,0.28)';
  const border     = realm === 'day' ? 'rgba(16,185,129,0.22)' : 'rgba(139,92,246,0.22)';

  function manifest() {
    if (isGenerating) return;
    setGenerated(false);
    setIsGenerating(true);
    setTimeout(() => { setIsGenerating(false); setGenerated(true); }, 2400);
  }

  const outputCount = Number(count) || 4;
  const outputs = SAMPLE_OUTPUTS.slice(0, Math.min(outputCount, 4));

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#07101c' }}>
      <SiteNav />

      {/* Page glow */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: realm === 'day'
            ? 'radial-gradient(ellipse 60% 50% at 15% 40%, rgba(16,185,129,0.07), transparent 70%)'
            : 'radial-gradient(ellipse 60% 50% at 15% 40%, rgba(139,92,246,0.09), transparent 70%)',
          transition: 'background 0.8s',
        }}
      />

      <div className="flex-1 flex items-start gap-0 pt-[72px]" style={{ minHeight: '100svh' }}>
        {/* ── LEFT SIDEBAR ── */}
        <div
          className="flex-shrink-0 h-[calc(100svh-72px)] sticky top-[72px] flex flex-col"
          style={{
            width: 'clamp(280px, 28vw, 400px)',
            background: 'rgba(9,16,30,0.92)',
            backdropFilter: 'blur(18px)',
            borderRight: `1px solid ${border}`,
            boxShadow: `4px 0 32px ${accentGlow}`,
            transition: 'border-color 0.5s, box-shadow 0.5s',
          }}
        >
          {/* Sidebar header */}
          <div
            className="px-6 py-5 flex items-center gap-3"
            style={{ borderBottom: `1px solid ${border}` }}
          >
            <motion.div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ background: accent }}
              animate={{ boxShadow: [`0 0 5px ${accent}`, `0 0 14px ${accent}`, `0 0 5px ${accent}`] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', color: '#f8fafc', letterSpacing: '0.22em', textTransform: 'uppercase' }}>
              The Forge
            </h1>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.18em', textTransform: 'uppercase', marginLeft: 'auto' }}>
              v4
            </span>
          </div>

          {/* Scrollable controls */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">

            {/* Realm toggle */}
            <Field label="Dimensional Realm">
              <div className="flex p-1 rounded-xl" style={{ background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.05)' }}>
                {(['day', 'star'] as const).map((r) => {
                  const col = r === 'day' ? '#10b981' : '#8b5cf6';
                  const on  = realm === r;
                  return (
                    <button key={r} onClick={() => { setRealm(r); setGenerated(false); }}
                      className="flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-300"
                      style={{ fontFamily: 'Outfit, sans-serif', background: on ? `${col}1f` : 'transparent', color: on ? col : 'rgba(255,255,255,0.3)', border: on ? `1px solid ${col}44` : '1px solid transparent' }}>
                      {r === 'day' ? 'Day Realm' : 'Star Realm'}
                    </button>
                  );
                })}
              </div>
            </Field>

            {/* Incantation */}
            <Field label="The Incantation" accent={accent} dot>
              <textarea rows={4} value={prompt} onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the masterpiece you wish to manifest..."
                className="w-full resize-none rounded-xl p-3.5 text-sm outline-none"
                style={{ fontFamily: 'Outfit, sans-serif', background: 'rgba(255,255,255,0.04)', border: `1px solid ${prompt ? accent + '55' : 'rgba(255,255,255,0.07)'}`, color: '#f8fafc', lineHeight: 1.65, transition: 'border-color 0.3s' }} />
            </Field>

            {/* Wards */}
            <Field label="Wards (Exclusions)" labelColor="rgba(248,113,113,0.5)" dotColor="#991b1b" dotBorder="rgba(239,68,68,0.4)" dot>
              <textarea rows={2} value={negPrompt} onChange={(e) => setNegPrompt(e.target.value)}
                placeholder="Elements to banish..."
                className="w-full resize-none rounded-xl p-3 outline-none"
                style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(248,250,252,0.5)', lineHeight: 1.5 }} />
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
                    style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', letterSpacing: '0.1em', background: aspect === ar.label ? `${accent}1c` : 'rgba(255,255,255,0.04)', border: `1px solid ${aspect === ar.label ? accent + '55' : 'rgba(255,255,255,0.07)'}`, color: aspect === ar.label ? accent : 'rgba(255,255,255,0.38)' }}>
                    <div style={{ width: ar.w * 0.85, height: ar.h * 0.85, border: '1.5px solid currentColor', borderRadius: 2 }} />
                    {ar.label}
                  </button>
                ))}
              </div>
            </Field>

            {/* Count + Quality */}
            <div className="grid grid-cols-2 gap-3">
              <Field label="Manifestations">
                <GlassSelect value={count} onChange={setCount}>
                  {['1', '2', '4'].map((n) => <option key={n} value={n} style={{ background: '#070e1a' }}>{n} {n === '1' ? 'vision' : 'visions'}</option>)}
                </GlassSelect>
              </Field>
              <Field label="Quality">
                <GlassSelect value={quality} onChange={setQuality}>
                  {['Fast', 'High Quality'].map((q) => <option key={q} value={q} style={{ background: '#070e1a' }}>{q}</option>)}
                </GlassSelect>
              </Field>
            </div>

            {/* Seed */}
            <Field label="Magic Seed (Optional)" labelColor="rgba(255,255,255,0.25)">
              <input type="number" value={seed} onChange={(e) => setSeed(e.target.value)}
                placeholder="Leave empty for random..."
                className="w-full rounded-xl px-4 h-10 outline-none"
                style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: 'rgba(248,250,252,0.5)' }} />
            </Field>
          </div>

          {/* Manifest button */}
          <div className="px-5 py-5" style={{ borderTop: `1px solid ${border}` }}>
            <motion.button onClick={manifest} disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2.5 rounded-xl font-bold uppercase tracking-widest text-white"
              style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.72rem', height: 52, background: isGenerating ? 'rgba(255,255,255,0.06)' : `linear-gradient(135deg,${accent},${accent}bb)`, boxShadow: isGenerating ? 'none' : `0 0 32px ${accentGlow}`, cursor: isGenerating ? 'not-allowed' : 'pointer', transition: 'background 0.4s, box-shadow 0.4s' }}
              whileHover={!isGenerating ? { scale: 1.02 } : {}}
              whileTap={!isGenerating ? { scale: 0.98 } : {}}>
              {isGenerating ? (
                <>
                  <motion.div className="w-4 h-4 border-2 rounded-full"
                    style={{ borderColor: `${accent} transparent transparent transparent` }}
                    animate={{ rotate: 360 }} transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }} />
                  Weaving the Aether…
                </>
              ) : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83" />
                  </svg>
                  Manifest Vision
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* ── RIGHT: OUTPUT ── */}
        <div className="flex-1 min-w-0 h-[calc(100svh-72px)] overflow-y-auto p-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <div style={{ height: 1, flex: 1, background: `linear-gradient(90deg,${accent}44,transparent)`, transition: 'background 0.5s' }} />
            <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.28em', textTransform: 'uppercase' }}>Manifestations</span>
            <div style={{ height: 1, flex: 1, background: `linear-gradient(270deg,${accent}44,transparent)`, transition: 'background 0.5s' }} />
          </div>

          {/* Grid */}
          <div className={`grid gap-4 ${outputCount <= 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-2'}`}>
            {Array.from({ length: Math.min(outputCount, 4) }).map((_, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: aspect === '9:16' ? '3/4' : '4/3' }}>

                <AnimatePresence>
                  {!generated && !isGenerating && (
                    <motion.div className="absolute inset-0 flex flex-col items-center justify-center gap-2"
                      style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}
                      exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                      <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${accent}14`, border: `1px solid ${accent}2a` }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={accent} strokeWidth="2" opacity="0.45">
                          <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" />
                        </svg>
                      </div>
                      <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.18)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>Awaiting Vision</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isGenerating && (
                    <motion.div className="absolute inset-0 overflow-hidden"
                      style={{ background: 'rgba(7,14,26,0.92)', border: `1px solid ${accent}2a` }}
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <motion.div className="absolute inset-0"
                        style={{ background: `linear-gradient(110deg,transparent 20%,${accent}14 50%,transparent 80%)`, backgroundSize: '200% 100%' }}
                        animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
                        transition={{ duration: 1.3, repeat: Infinity, ease: 'linear', delay: i * 0.2 }} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', color: accent, letterSpacing: '0.35em', textTransform: 'uppercase' }}
                          animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.2 }}>
                          Conjuring…
                        </motion.span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {generated && outputs[i] && (
                    <motion.div className="absolute inset-0"
                      initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.9, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}>
                      <img src={`${import.meta.env.BASE_URL}assets/${outputs[i]}`} className="w-full h-full object-cover" alt="" />
                      {['top-2 left-2 border-t-2 border-l-2','top-2 right-2 border-t-2 border-r-2','bottom-2 left-2 border-b-2 border-l-2','bottom-2 right-2 border-b-2 border-r-2'].map((cls, ci) => (
                        <div key={ci} className={`absolute w-4 h-4 pointer-events-none ${cls}`} style={{ borderColor: accent }} />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {generated && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
              className="text-center mt-6"
              style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.12em' }}>
              Sample visions — sign up to conjure your own masterpiece
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, labelColor, accent, dot, dotColor, dotBorder, children }: {
  label: string; labelColor?: string; accent?: string; dot?: boolean; dotColor?: string; dotBorder?: string; children: React.ReactNode;
}) {
  return (
    <div>
      <label style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.62rem', color: labelColor ?? 'rgba(246,196,67,0.65)', textTransform: 'uppercase', letterSpacing: '0.22em', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
        {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor ?? accent ?? '#10b981', boxShadow: `0 0 6px ${dotColor ?? accent ?? '#10b981'}`, display: 'inline-block', border: dotBorder ? `1px solid ${dotBorder}` : undefined }} />}
        {label}
      </label>
      {children}
    </div>
  );
}

function GlassSelect({ value, onChange, children }: { value: string; onChange: (v: string) => void; children: React.ReactNode; }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl px-4 h-10 outline-none appearance-none cursor-pointer"
      style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', color: '#f8fafc' }}>
      {children}
    </select>
  );
}
