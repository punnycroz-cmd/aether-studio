import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteNav } from '../components/SiteNav';

type Realm = 'all' | 'day' | 'star';

const IMAGES = [
  { src: 'vault-gallery.png',         realm: 'day',  title: 'Hall of Visions',       date: 'May 2, 2026'   },
  { src: 'gallery-landscape.png',     realm: 'day',  title: 'Emerald Horizon',        date: 'May 1, 2026'   },
  { src: 'gallery-portrait.png',      realm: 'star', title: 'Star-Weaver Portrait',   date: 'Apr 30, 2026'  },
  { src: 'gallery-architectural.png', realm: 'day',  title: 'Arcane Architecture',    date: 'Apr 29, 2026'  },
  { src: 'gallery-portrait.png',      realm: 'star', title: 'Twilight Conjuration',   date: 'Apr 28, 2026'  },
  { src: 'gallery-landscape.png',     realm: 'star', title: 'Constellation Dreams',   date: 'Apr 27, 2026'  },
];

const FILTERS: { label: string; value: Realm }[] = [
  { label: 'All Visions', value: 'all' },
  { label: 'Day Realm',   value: 'day' },
  { label: 'Star Realm',  value: 'star' },
];

export function VaultPage() {
  const [filter, setFilter] = useState<Realm>('all');
  const [hovered, setHovered] = useState<number | null>(null);

  const visible = IMAGES.filter((img) => filter === 'all' || img.realm === filter);
  const dayAccent  = '#10b981';
  const starAccent = '#8b5cf6';

  return (
    <div className="min-h-screen" style={{ background: '#080f1c' }}>
      <SiteNav />

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(246,227,186,0.06), transparent 60%)',
      }} />

      <div className="pt-[72px] min-h-screen">
        <div className="max-w-6xl mx-auto px-8 py-12">

          {/* Header */}
          <motion.div className="text-center mb-12"
            initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#6D542F', fontWeight: 700, textShadow: '0 2px 20px rgba(246,227,186,0.2)' }}>
              Your Grimoire
            </h1>
            <p className="mt-3 uppercase tracking-widest" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.75rem', color: 'rgba(246,196,67,0.5)' }}>
              Every conjured vision, preserved and curated
            </p>
            {/* Ornamental divider */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <div style={{ height: 1, width: '8vw', background: 'linear-gradient(90deg,transparent,rgba(246,227,186,0.35))' }} />
              <div style={{ width: 8, height: 8, background: 'rgba(246,196,67,0.6)', transform: 'rotate(45deg)' }} />
              <div style={{ height: 1, width: '8vw', background: 'linear-gradient(270deg,transparent,rgba(246,227,186,0.35))' }} />
            </div>
          </motion.div>

          {/* Filter tabs */}
          <motion.div className="flex items-center justify-center gap-2 mb-10"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}>
            <div className="flex p-1 rounded-2xl" style={{ background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.06)' }}>
              {FILTERS.map((f) => {
                const on = filter === f.value;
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
          </motion.div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visible.map((img, i) => {
                const col = img.realm === 'day' ? dayAccent : starAccent;
                return (
                  <motion.div key={img.title + i} layout
                    initial={{ opacity: 0, scale: 0.92, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.88, y: 10 }}
                    transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="relative rounded-2xl overflow-hidden cursor-pointer group"
                    style={{ aspectRatio: i % 3 === 1 ? '3/4' : '4/3', border: `1px solid ${col}28`, boxShadow: hovered === i ? `0 0 40px ${col}30` : 'none', transition: 'box-shadow 0.4s' }}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                    whileHover={{ scale: 1.02 }}>
                    <img src={`${import.meta.env.BASE_URL}assets/${img.src}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      alt={img.title} />

                    {/* Overlay */}
                    <div className="absolute inset-0 transition-opacity duration-300"
                      style={{ background: `linear-gradient(to top, rgba(5,8,20,0.88) 0%, transparent 55%)`, opacity: hovered === i ? 1 : 0.7 }} />

                    {/* Corner ornaments */}
                    {['top-2 left-2 border-t border-l','top-2 right-2 border-t border-r','bottom-2 left-2 border-b border-l','bottom-2 right-2 border-b border-r'].map((cls, ci) => (
                      <div key={ci} className={`absolute w-3.5 h-3.5 pointer-events-none transition-opacity duration-300 ${cls}`}
                        style={{ borderColor: col, opacity: hovered === i ? 0.9 : 0.3 }} />
                    ))}

                    {/* Realm badge */}
                    <div className="absolute top-3 right-10 px-2.5 py-1 rounded-full"
                      style={{ background: `${col}22`, border: `1px solid ${col}44` }}>
                      <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: col, textTransform: 'uppercase', letterSpacing: '0.18em' }}>
                        {img.realm === 'day' ? 'Day' : 'Star'}
                      </span>
                    </div>

                    {/* Bottom info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', color: '#F6E3BA', fontWeight: 600, letterSpacing: '0.08em' }}>{img.title}</p>
                      <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: 'rgba(248,250,252,0.4)', marginTop: 2, letterSpacing: '0.1em' }}>{img.date}</p>
                    </div>
                  </motion.div>
                );
              })}

              {/* Empty slots */}
              {Array.from({ length: Math.max(0, 6 - visible.length) }).map((_, i) => (
                <motion.div key={`empty-${i}`} layout
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="rounded-2xl flex flex-col items-center justify-center gap-3"
                  style={{ aspectRatio: '4/3', background: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.08)' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" />
                  </svg>
                  <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                    Awaiting Vision
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
