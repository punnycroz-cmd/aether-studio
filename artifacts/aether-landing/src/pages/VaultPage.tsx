import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteNav } from '../components/SiteNav';
import { Lightbox, type LbImage } from '../components/Lightbox';

type Realm = 'all' | 'day' | 'star';

const BASE_IMAGES: (LbImage & { hidden?: boolean })[] = [
  { src: 'vault-gallery.png',         realm: 'day',  title: 'Hall of Visions',       date: 'May 2, 2026',  model: 'Aether Synthesis v4.2', prompt: 'Grandiose gallery hall lit by hundreds of candles, ancient portraits on stone walls, mystical atmosphere, fantasy oil painting' },
  { src: 'gallery-portrait.png',      realm: 'star', title: 'Star-Weaver Portrait',  date: 'Apr 30, 2026', model: 'Hyper Anime',            prompt: 'Celestial woman with violet eyes, constellation tattoos, flowing silver hair, cosmic backdrop, ultra-detailed anime portrait' },
  { src: 'gallery-landscape.png',     realm: 'day',  title: 'Emerald Horizon',       date: 'May 1, 2026',  model: 'Epic Concept Art',       prompt: 'Towering crystal spires across a valley at dawn, emerald light, epic cinematic fantasy landscape, 8k resolution' },
  { src: 'gallery-architectural.png', realm: 'day',  title: 'Arcane Architecture',   date: 'Apr 29, 2026', model: 'Gothic Ink',             prompt: 'Ancient gothic cathedral with glowing rune carvings, dramatic light through stained glass, dark fantasy, detailed' },
  { src: 'gallery-portrait.png',      realm: 'star', title: 'Twilight Conjuration',  date: 'Apr 28, 2026', model: 'Aether Synthesis v4.2', prompt: 'Sorceress casting violet spell under twin moons, magical particles, dark fantasy art, dramatic shadows and light' },
  { src: 'gallery-landscape.png',     realm: 'star', title: 'Constellation Dreams',  date: 'Apr 27, 2026', model: 'Ghibli Cinematic',       prompt: 'Girl lying in a field of glowing flowers gazing at a galaxy overhead, dreamlike Ghibli style, warm and peaceful' },
];

const FILTERS: { label: string; value: Realm }[] = [
  { label: 'All Visions', value: 'all'  },
  { label: 'Day Realm',   value: 'day'  },
  { label: 'Star Realm',  value: 'star' },
];

export function VaultPage() {
  const [filter, setFilter]       = useState<Realm>('all');
  const [showHidden, setShowHidden] = useState(false);
  const [hiddenIds, setHiddenIds] = useState<Set<number>>(new Set());
  const [banishedIds, setBanishedIds] = useState<Set<number>>(new Set());
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const dayAccent  = '#10b981';
  const starAccent = '#8b5cf6';

  const visible = BASE_IMAGES
    .map((img, i) => ({ ...img, _idx: i }))
    .filter((img) => !banishedIds.has(img._idx))
    .filter((img) => filter === 'all' || img.realm === filter)
    .filter((img) => showHidden || !hiddenIds.has(img._idx));

  const activeLbImages = visible;
  const lbPos = lightboxIdx !== null ? lightboxIdx : 0;

  function hide(idx: number) {
    setHiddenIds((prev) => new Set(prev).add(idx));
  }
  function banish(idx: number) {
    setBanishedIds((prev) => new Set(prev).add(idx));
    if (lightboxIdx !== null) setLightboxIdx(null);
  }
  function findVisibleIdx(originalIdx: number) {
    return visible.findIndex((v) => v._idx === originalIdx);
  }

  const hiddenCount = Array.from(hiddenIds).filter((id) => !banishedIds.has(id) && (filter === 'all' || BASE_IMAGES[id].realm === filter)).length;

  return (
    <div className="min-h-screen" style={{ background: '#080f1c' }}>
      <SiteNav />

      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(246,227,186,0.06), transparent 55%)',
      }} />

      <div className="pt-[72px]">
        <div className="max-w-6xl mx-auto px-8 py-12">

          {/* Header */}
          <motion.div className="text-center mb-10"
            initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: '#6D542F', fontWeight: 700, textShadow: '0 2px 24px rgba(246,227,186,0.18)' }}>
              Your Grimoire
            </h1>
            <p className="mt-3 uppercase tracking-widest" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.72rem', color: 'rgba(246,196,67,0.45)' }}>
              {BASE_IMAGES.length - banishedIds.size} visions preserved · {hiddenIds.size} archived
            </p>
            <div className="flex items-center justify-center gap-4 mt-5">
              <div style={{ height: 1, width: '8vw', background: 'linear-gradient(90deg,transparent,rgba(246,227,186,0.3))' }} />
              <div style={{ width: 7, height: 7, background: 'rgba(246,196,67,0.55)', transform: 'rotate(45deg)' }} />
              <div style={{ height: 1, width: '8vw', background: 'linear-gradient(270deg,transparent,rgba(246,227,186,0.3))' }} />
            </div>
          </motion.div>

          {/* Filters + Show Hidden */}
          <motion.div className="flex items-center justify-between gap-4 mb-10 flex-wrap"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}>
            <div className="flex p-1 rounded-2xl" style={{ background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.06)' }}>
              {FILTERS.map((f) => {
                const on  = filter === f.value;
                const col = f.value === 'star' ? starAccent : f.value === 'day' ? dayAccent : '#F6E3BA';
                return (
                  <button key={f.value} onClick={() => setFilter(f.value)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300"
                    style={{ fontFamily: 'Outfit, sans-serif', background: on ? `${col}1c` : 'transparent', color: on ? col : 'rgba(255,255,255,0.3)', border: on ? `1px solid ${col}44` : '1px solid transparent' }}>
                    {f.label}
                  </button>
                );
              })}
            </div>

            {hiddenCount > 0 && (
              <button onClick={() => setShowHidden((s) => !s)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300"
                style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.65rem', color: showHidden ? '#F6E3BA' : 'rgba(255,255,255,0.3)', background: showHidden ? 'rgba(246,227,186,0.08)' : 'rgba(255,255,255,0.04)', border: `1px solid ${showHidden ? 'rgba(246,227,186,0.3)' : 'rgba(255,255,255,0.08)'}`, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {showHidden ? <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></> : <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></>}
                </svg>
                {showHidden ? 'Hide Archived' : `Show Archived (${hiddenCount})`}
              </button>
            )}
          </motion.div>

          {/* Masonry Grid */}
          <div className="columns-2 lg:columns-3 gap-5">
            <AnimatePresence>
              {visible.map((img, i) => {
                const col = img.realm === 'day' ? dayAccent : starAccent;
                const isHidden = hiddenIds.has(img._idx);
                return (
                  <motion.div key={img._idx}
                    layout
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: isHidden ? 0.35 : 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.3 } }}
                    transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="break-inside-avoid mb-5 relative rounded-2xl overflow-hidden cursor-pointer group"
                    style={{
                      aspectRatio: img._idx % 3 === 1 ? '3/4' : '4/3',
                      border: `1px solid ${col}28`,
                      boxShadow: isHidden ? 'none' : undefined,
                    }}
                    onClick={() => { const vi = findVisibleIdx(img._idx); if (vi >= 0) setLightboxIdx(vi); }}
                    whileHover={!isHidden ? { scale: 1.02, boxShadow: `0 0 36px ${col}28` } : {}}>

                    <img src={`${import.meta.env.BASE_URL}assets/${img.src}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      alt={img.title} />

                    {/* Base gradient */}
                    <div className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top, rgba(5,8,20,0.85) 0%, transparent 50%)' }} />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-250"
                      style={{ background: `linear-gradient(160deg,${col}0a,rgba(0,0,0,0.4))` }} />

                    {/* Corner ornaments */}
                    {(['top-2 left-2 border-t border-l','top-2 right-2 border-t border-r','bottom-2 left-2 border-b border-l','bottom-2 right-2 border-b border-r'] as const).map((cls, ci) => (
                      <div key={ci} className={`absolute w-3.5 h-3.5 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-70 ${cls}`}
                        style={{ borderColor: col }} />
                    ))}

                    {/* Realm badge */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full"
                      style={{ background: `${col}22`, border: `1px solid ${col}44` }}>
                      <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.52rem', color: col, textTransform: 'uppercase', letterSpacing: '0.18em' }}>
                        {img.realm === 'day' ? 'Day' : 'Star'}
                      </span>
                    </div>

                    {/* Hidden badge */}
                    {isHidden && (
                      <div className="absolute top-3 right-3 px-2 py-1 rounded-full"
                        style={{ background: 'rgba(246,196,67,0.12)', border: '1px solid rgba(246,196,67,0.25)' }}>
                        <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.52rem', color: 'rgba(246,196,67,0.6)', textTransform: 'uppercase', letterSpacing: '0.18em' }}>Archived</span>
                      </div>
                    )}

                    {/* Action buttons on hover */}
                    {!isHidden && (
                      <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button onClick={(e) => { e.stopPropagation(); hide(img._idx); }}
                          className="w-7 h-7 rounded-full flex items-center justify-center transition-all hover:scale-110"
                          style={{ background: 'rgba(0,0,0,0.65)', border: '1px solid rgba(255,255,255,0.14)' }}
                          title="Archive Vision">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); banish(img._idx); }}
                          className="w-7 h-7 rounded-full flex items-center justify-center transition-all hover:scale-110"
                          style={{ background: 'rgba(239,68,68,0.18)', border: '1px solid rgba(239,68,68,0.35)' }}
                          title="Banish Forever">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(248,113,113,0.8)" strokeWidth="2"><polyline points="3,6 5,6 21,6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
                        </button>
                      </div>
                    )}

                    {/* Bottom info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.82rem', color: '#F6E3BA', fontWeight: 600, letterSpacing: '0.08em' }}>{img.title}</p>
                      <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: 'rgba(248,250,252,0.38)', marginTop: 2, letterSpacing: '0.1em' }}>{img.date} · {img.model}</p>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Empty slots when filtered */}
            {visible.length === 0 && (
              <div className="col-span-full text-center py-24">
                <p style={{ fontFamily: 'Cinzel, serif', fontSize: '1.2rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.15em' }}>The Grimoire is empty</p>
                <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.1)', marginTop: 8, letterSpacing: '0.1em' }}>No visions match this realm filter</p>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <Lightbox
          images={activeLbImages}
          index={lbPos}
          onClose={() => setLightboxIdx(null)}
          onNavigate={setLightboxIdx}
          onHide={(i) => hide(activeLbImages[i]._idx as number)}
          onBanish={(i) => banish(activeLbImages[i]._idx as number)}
        />
      )}
    </div>
  );
}
