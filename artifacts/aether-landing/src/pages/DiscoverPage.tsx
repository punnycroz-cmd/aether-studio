import { useState } from 'react';
import { motion } from 'framer-motion';
import { SiteNav } from '../components/SiteNav';

const CHARS = [
  { img: 'char-mage.png',    name: 'The Arcanist',     role: 'Conjures visions from raw thought',     accent: '#10b981', glow: 'rgba(16,185,129,0.35)',  lore: 'Master of the emerald arts, the Arcanist channels pure creative energy into form. Her grimoire holds a thousand spells yet uncast.' },
  { img: 'char-star.png',    name: 'The Star-Weaver',  role: 'Threads constellations into art',        accent: '#8b5cf6', glow: 'rgba(139,92,246,0.4)',   lore: 'Born of starlight and shadow, she maps the cosmos onto every canvas. Each creation is a new constellation in the Aether.' },
  { img: 'char-lantern.png', name: 'The Keeper',       role: 'Preserves light across the Aether',     accent: '#f6c043', glow: 'rgba(246,192,67,0.35)',  lore: 'Guardian of the golden lantern, the Keeper ensures no vision fades. Her warmth illuminates paths through the darkest realms.' },
  { img: 'char-dream.png',   name: 'The Dreamwright',  role: 'Sculpts worlds from sleeping minds',    accent: '#67e8f9', glow: 'rgba(103,232,249,0.35)', lore: 'She walks between waking and dreaming, gathering fragments of imagination. Her crystal orb holds visions yet to be dreamed.' },
];

const GALLERY = [
  { src: 'gallery-landscape.png',     title: 'Emerald Horizon'   },
  { src: 'vault-gallery.png',         title: 'Hall of Visions'   },
  { src: 'gallery-portrait.png',      title: 'Star Portrait'     },
  { src: 'gallery-architectural.png', title: 'Arcane Spire'      },
  { src: 'gallery-landscape.png',     title: 'Misty Summoning'   },
  { src: 'gallery-portrait.png',      title: 'Dream Fragment'    },
];

export function DiscoverPage() {
  const [activeChar, setActiveChar] = useState(0);
  const char = CHARS[activeChar];

  return (
    <div className="min-h-screen" style={{ background: '#080c1a' }}>
      <SiteNav />

      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: `radial-gradient(ellipse 70% 55% at 50% 20%, ${char.glow.replace('0.', '0.07')}, transparent 65%)`,
        transition: 'background 0.8s',
      }} />

      <div className="pt-[72px]">
        {/* ── CHARACTERS SECTION ── */}
        <div className="max-w-7xl mx-auto px-8 py-14">
          <motion.div className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#fff', fontWeight: 700 }}>
              Explore the <span style={{ color: '#8b5cf6' }}>Aether</span>
            </h1>
            <p className="mt-3 uppercase tracking-widest" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.75rem', color: 'rgba(248,250,252,0.38)' }}>
              A living gallery of conjured visions
            </p>
          </motion.div>

          {/* Characters row */}
          <div className="flex items-end justify-center gap-4 mb-10">
            {CHARS.map((c, i) => {
              const active = activeChar === i;
              return (
                <motion.div key={c.name}
                  onClick={() => setActiveChar(i)}
                  className="relative flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer"
                  style={{
                    width: active ? 'clamp(180px, 20vw, 260px)' : 'clamp(120px, 13vw, 170px)',
                    aspectRatio: '3/4',
                    border: `${active ? 2 : 1}px solid ${active ? c.accent : c.accent + '33'}`,
                    boxShadow: active ? `0 0 48px ${c.glow}` : 'none',
                    background: 'linear-gradient(160deg,rgba(10,15,30,0.95),rgba(5,8,18,0.98))',
                    transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s, border 0.4s',
                  }}
                  whileHover={{ scale: active ? 1 : 1.04 }}>

                  {/* Glow halo */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-1/3 blur-2xl rounded-full pointer-events-none"
                    style={{ background: c.glow, opacity: active ? 0.65 : 0.3, transition: 'opacity 0.4s' }} />

                  <img src={`${import.meta.env.BASE_URL}assets/${c.img}`} alt={c.name}
                    className="relative z-10 w-full h-full object-contain object-bottom"
                    style={{ padding: '6% 8% 0' }} />

                  {/* Bottom fog */}
                  <div className="absolute bottom-0 left-0 right-0 h-1/3 z-20 pointer-events-none"
                    style={{ background: 'linear-gradient(to top,rgba(5,8,18,0.95) 0%,transparent 100%)' }} />

                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] z-30"
                    style={{ background: `linear-gradient(90deg,transparent,${c.accent},transparent)`, opacity: active ? 1 : 0.3, transition: 'opacity 0.4s' }} />

                  {/* Name label */}
                  <div className="absolute bottom-3 left-0 right-0 z-30 text-center">
                    <span style={{ fontFamily: 'Cinzel, serif', fontSize: active ? '0.75rem' : '0.62rem', color: active ? c.accent : 'rgba(255,255,255,0.45)', letterSpacing: '0.14em', transition: 'font-size 0.4s, color 0.4s' }}>
                      {c.name}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Active character info */}
          <motion.div
            key={activeChar}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mx-auto text-center mb-6 px-4">
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)', color: char.accent, fontWeight: 700, letterSpacing: '0.1em' }}>
              {char.name}
            </h2>
            <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.38)', textTransform: 'uppercase', letterSpacing: '0.2em', marginTop: 6 }}>
              {char.role}
            </p>
            <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.9rem', color: 'rgba(248,250,252,0.55)', lineHeight: 1.7, marginTop: 12 }}>
              {char.lore}
            </p>
          </motion.div>

          {/* Accent line */}
          <motion.div className="mx-auto mb-16"
            style={{ height: 1, background: `linear-gradient(90deg,transparent,${char.accent}55,transparent)`, transition: 'background 0.5s' }}
            animate={{ width: ['0%', '50%'] }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
        </div>

        {/* ── GALLERY ── */}
        <div style={{ background: 'rgba(0,0,0,0.3)', borderTop: '1px solid rgba(139,92,246,0.12)', borderBottom: '1px solid rgba(139,92,246,0.12)' }}>
          <div className="max-w-7xl mx-auto px-8 py-14">
            <div className="flex items-center gap-4 mb-10">
              <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg,rgba(139,92,246,0.4),transparent)' }} />
              <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.28em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                Conjured Visions
              </h2>
              <div style={{ height: 1, flex: 1, background: 'linear-gradient(270deg,rgba(139,92,246,0.4),transparent)' }} />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {GALLERY.map((img, i) => (
                <motion.div key={i}
                  className="relative rounded-xl overflow-hidden cursor-pointer group"
                  style={{ aspectRatio: i % 4 === 1 ? '3/4' : '4/3', border: '1px solid rgba(139,92,246,0.15)' }}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.02, boxShadow: '0 0 32px rgba(139,92,246,0.25)' }}>
                  <img src={`${import.meta.env.BASE_URL}assets/${img.src}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={img.title} />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(to top,rgba(5,8,20,0.75) 0%,transparent 55%)' }} />
                  <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.7rem', color: '#F6E3BA', letterSpacing: '0.1em' }}>{img.title}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
