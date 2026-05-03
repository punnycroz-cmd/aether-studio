import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { SiteNav } from '../components/SiteNav';
import { Lightbox, type LbImage } from '../components/Lightbox';

const CHARS = [
  { img: 'char-mage.png',    name: 'The Arcanist',    role: 'Conjures visions from raw thought',   accent: '#10b981', glow: 'rgba(16,185,129,0.35)',  lore: 'Master of the emerald arts, the Arcanist channels pure creative energy into form. Her grimoire holds a thousand spells yet uncast.' },
  { img: 'char-star.png',    name: 'The Star-Weaver', role: 'Threads constellations into art',      accent: '#8b5cf6', glow: 'rgba(139,92,246,0.4)',   lore: 'Born of starlight and shadow, she maps the cosmos onto every canvas. Each creation is a new constellation in the Aether.' },
  { img: 'char-lantern.png', name: 'The Keeper',      role: 'Preserves light across the Aether',   accent: '#f6c043', glow: 'rgba(246,192,67,0.35)',  lore: 'Guardian of the golden lantern, the Keeper ensures no vision fades. Her warmth illuminates paths through the darkest realms.' },
  { img: 'char-dream.png',   name: 'The Dreamwright', role: 'Sculpts worlds from sleeping minds',   accent: '#67e8f9', glow: 'rgba(103,232,249,0.35)', lore: 'She walks between waking and dreaming, gathering fragments of imagination. Her crystal orb holds visions yet to be dreamed.' },
];

const FEED: (LbImage & { creator: string; avatar: string; likes: number; clones: number; realm: 'day' | 'star' })[] = [
  { src: 'gallery-landscape.png',     title: 'Emerald Horizon',         creator: 'starweaver_92',   avatar: 'SW', likes: 847,  clones: 234, realm: 'day',  model: 'Epic Concept Art',       date: 'May 1, 2026',  prompt: 'Towering crystal spires at dawn, emerald light, epic cinematic fantasy landscape, breathtaking, 8k' },
  { src: 'vault-gallery.png',         title: 'Hall of Visions',         creator: 'arcana_moth',     avatar: 'AM', likes: 1203, clones: 410, realm: 'day',  model: 'Aether Synthesis v4.2',  date: 'May 2, 2026',  prompt: 'Grandiose gallery hall with hundreds of candles, ancient portraits, mystical atmosphere, fantasy oil painting' },
  { src: 'gallery-portrait.png',      title: 'Star-Weaver Portrait',    creator: 'lunarveil',       avatar: 'LV', likes: 2104, clones: 689, realm: 'star', model: 'Hyper Anime',            date: 'Apr 30, 2026', prompt: 'Celestial woman with violet eyes, constellation tattoos, flowing silver hair, cosmic backdrop, ultra-detailed' },
  { src: 'gallery-architectural.png', title: 'Arcane Cathedral',        creator: 'grimoire_echo',   avatar: 'GE', likes: 567,  clones: 122, realm: 'day',  model: 'Gothic Ink',             date: 'Apr 29, 2026', prompt: 'Ancient gothic cathedral with glowing rune carvings, dramatic light through stained glass, dark fantasy' },
  { src: 'gallery-portrait.png',      title: 'Twilight Conjuration',    creator: 'void_painter',    avatar: 'VP', likes: 934,  clones: 301, realm: 'star', model: 'Aether Synthesis v4.2',  date: 'Apr 28, 2026', prompt: 'Sorceress casting violet spell under twin moons, magical particles, dark fantasy art, dramatic shadows' },
  { src: 'gallery-landscape.png',     title: 'Constellation Dreams',    creator: 'miko_dreams',     avatar: 'MD', likes: 1567, clones: 478, realm: 'star', model: 'Ghibli Cinematic',       date: 'Apr 27, 2026', prompt: 'Girl in glowing flower field gazing at a galaxy overhead, dreamlike Ghibli style, warm and ethereal' },
];

export function DiscoverPage() {
  const [activeChar, setActiveChar] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [cloneToast, setCloneToast] = useState<string | null>(null);
  const [, navigate] = useLocation();
  const char = CHARS[activeChar];

  function cloneItem(item: typeof FEED[0]) {
    if (item.prompt) sessionStorage.setItem('forgePrompt', item.prompt);
    setCloneToast(item.title);
    setTimeout(() => { setCloneToast(null); navigate('/forge'); }, 900);
  }

  return (
    <div className="min-h-screen" style={{ background: '#080c1a' }}>
      <SiteNav />

      <div className="fixed inset-0 pointer-events-none" style={{
        background: `radial-gradient(ellipse 70% 55% at 50% 18%, ${char.glow.replace(/[\d.]+\)$/, '0.07)')}, transparent 65%)`,
        transition: 'background 0.8s',
      }} />

      {/* Clone toast */}
      <AnimatePresence>
        {cloneToast && (
          <motion.div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl"
            style={{ background: 'rgba(139,92,246,0.18)', border: '1px solid rgba(139,92,246,0.4)', backdropFilter: 'blur(12px)' }}
            initial={{ opacity: 0, y: 24, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.4 }}>
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.75rem', color: '#c4b5fd', letterSpacing: '0.1em' }}>
              Incantation cloned — opening the Forge…
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-[72px]">

        {/* ── CHARACTERS ── */}
        <div className="max-w-7xl mx-auto px-8 py-12">
          <motion.div className="text-center mb-10"
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: '#fff', fontWeight: 700 }}>
              Explore the <span style={{ color: '#8b5cf6' }}>Aether</span>
            </h1>
            <p className="mt-3 uppercase tracking-widest" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.72rem', color: 'rgba(248,250,252,0.32)' }}>
              Discover styles, clone incantations, and forge your own visions
            </p>
          </motion.div>

          {/* Characters row */}
          <div className="flex items-end justify-center gap-3 mb-8">
            {CHARS.map((c, i) => {
              const active = activeChar === i;
              return (
                <motion.div key={c.name} onClick={() => setActiveChar(i)}
                  className="relative flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer"
                  style={{
                    width: active ? 'clamp(160px, 18vw, 240px)' : 'clamp(110px, 12vw, 155px)',
                    aspectRatio: '3/4',
                    border: `${active ? 2 : 1}px solid ${active ? c.accent : c.accent + '33'}`,
                    boxShadow: active ? `0 0 48px ${c.glow}` : 'none',
                    background: 'linear-gradient(160deg,rgba(10,15,30,0.95),rgba(5,8,18,0.98))',
                    transition: 'width 0.5s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s, border 0.4s',
                  }}
                  whileHover={{ scale: active ? 1 : 1.04 }}>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4/5 h-1/3 blur-2xl rounded-full pointer-events-none"
                    style={{ background: c.glow, opacity: active ? 0.6 : 0.25, transition: 'opacity 0.4s' }} />
                  <img src={`${import.meta.env.BASE_URL}assets/${c.img}`} alt={c.name}
                    className="relative z-10 w-full h-full object-contain object-bottom" style={{ padding: '6% 8% 0' }} />
                  <div className="absolute bottom-0 left-0 right-0 h-1/3 z-20 pointer-events-none"
                    style={{ background: 'linear-gradient(to top,rgba(5,8,18,0.95),transparent)' }} />
                  <div className="absolute top-0 left-0 right-0 h-[2px] z-30"
                    style={{ background: `linear-gradient(90deg,transparent,${c.accent},transparent)`, opacity: active ? 1 : 0.3, transition: 'opacity 0.4s' }} />
                  <div className="absolute bottom-3 left-0 right-0 z-30 text-center">
                    <span style={{ fontFamily: 'Cinzel, serif', fontSize: active ? '0.72rem' : '0.58rem', color: active ? c.accent : 'rgba(255,255,255,0.4)', letterSpacing: '0.14em', transition: 'all 0.4s' }}>
                      {c.name}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Active char info */}
          <motion.div key={activeChar}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mx-auto text-center mb-4 px-4">
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.1rem, 2.2vw, 1.6rem)', color: char.accent, fontWeight: 700, letterSpacing: '0.1em' }}>
              {char.name}
            </h2>
            <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.68rem', color: 'rgba(255,255,255,0.32)', textTransform: 'uppercase', letterSpacing: '0.2em', marginTop: 5 }}>
              {char.role}
            </p>
            <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.88rem', color: 'rgba(248,250,252,0.5)', lineHeight: 1.7, marginTop: 10 }}>
              {char.lore}
            </p>
          </motion.div>

          <div className="mx-auto mb-12" style={{ height: 1, background: `linear-gradient(90deg,transparent,${char.accent}44,transparent)`, maxWidth: '40%', transition: 'background 0.5s' }} />
        </div>

        {/* ── COMMUNITY FEED ── */}
        <div style={{ background: 'rgba(0,0,0,0.35)', borderTop: '1px solid rgba(139,92,246,0.1)', borderBottom: '1px solid rgba(139,92,246,0.1)' }}>
          <div className="max-w-7xl mx-auto px-8 py-12">
            <div className="flex items-center gap-4 mb-8">
              <div style={{ height: 1, flex: 1, background: 'linear-gradient(90deg,rgba(139,92,246,0.35),transparent)' }} />
              <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.88rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.28em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                Global Discovery
              </h2>
              <div style={{ height: 1, flex: 1, background: 'linear-gradient(270deg,rgba(139,92,246,0.35),transparent)' }} />
            </div>

            <div className="columns-2 lg:columns-3 gap-5">
              {FEED.map((item, i) => {
                const col = item.realm === 'day' ? '#10b981' : '#8b5cf6';
                return (
                  <motion.div key={i}
                    className="break-inside-avoid mb-5 relative rounded-2xl overflow-hidden cursor-pointer group"
                    style={{ aspectRatio: i % 4 === 1 ? '3/4' : '4/3', border: `1px solid ${col}22` }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ scale: 1.02, boxShadow: `0 0 36px ${col}28` }}
                    onClick={() => setLightboxIdx(i)}
                  >
                    <img src={`${import.meta.env.BASE_URL}assets/${item.src}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt={item.title} />

                    {/* Overlay */}
                    <div className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top,rgba(5,8,20,0.9) 0%,rgba(5,8,20,0.1) 55%,transparent 100%)' }} />

                    {/* Hover tint */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: `linear-gradient(160deg,${col}0c,transparent)` }} />

                    {/* Realm badge */}
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full"
                      style={{ background: `${col}20`, border: `1px solid ${col}44` }}>
                      <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.52rem', color: col, textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                        {item.realm === 'day' ? 'Day' : 'Star'}
                      </span>
                    </div>

                    {/* Clone button on hover */}
                    <motion.button
                      className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: '#fff', background: 'rgba(139,92,246,0.65)', border: '1px solid rgba(139,92,246,0.5)', letterSpacing: '0.1em', backdropFilter: 'blur(6px)' }}
                      whileHover={{ scale: 1.08, background: 'rgba(139,92,246,0.85)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => { e.stopPropagation(); cloneItem(item); }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83" />
                      </svg>
                      Clone
                    </motion.button>

                    {/* Bottom info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.8rem', color: '#F6E3BA', fontWeight: 600, letterSpacing: '0.08em' }}>{item.title}</p>
                      <div className="flex items-center gap-3 mt-2">
                        {/* Avatar */}
                        <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: `${col}30`, border: `1px solid ${col}55` }}>
                          <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.45rem', color: col, fontWeight: 700 }}>{item.avatar}</span>
                        </div>
                        <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: col, letterSpacing: '0.06em' }}>{item.creator}</span>
                        <div className="ml-auto flex items-center gap-3">
                          <span className="flex items-center gap-1" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: 'rgba(255,255,255,0.35)' }}>
                            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                            {item.likes.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1" style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: 'rgba(255,255,255,0.3)' }}>
                            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"/></svg>
                            {item.clones}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <Lightbox
          images={FEED}
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onNavigate={setLightboxIdx}
        />
      )}
    </div>
  );
}
