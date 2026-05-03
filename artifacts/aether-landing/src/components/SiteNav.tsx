import { motion } from 'framer-motion';

const mascotImg = `${import.meta.env.BASE_URL}assets/mascot.png`;

const LINKS = [
  { label: 'The Forge', href: '#forge' },
  { label: 'Vault', href: '#vault' },
  { label: 'Discover', href: '#discover' },
];

export function SiteNav({ activeSection }: { activeSection: number }) {
  const dark = activeSection !== 2 && activeSection !== 4;

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-5"
      style={{
        background: dark ? 'rgba(10,10,20,0.55)' : 'rgba(255,255,255,0.45)',
        backdropFilter: 'blur(14px)',
        borderBottom: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
      }}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
    >
      {/* Brand mark */}
      <a href="#hero" className="flex items-center gap-3 no-underline">
        <img src={mascotImg} alt="Aether Studio" className="w-8 h-8 object-contain" />
        <span
          className="text-sm font-semibold tracking-[0.25em] uppercase"
          style={{
            fontFamily: 'Cinzel, serif',
            color: dark ? '#F6E3BA' : '#6D542F',
          }}
        >
          Aether Studio
        </span>
      </a>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-8">
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="text-sm tracking-widest uppercase no-underline transition-opacity hover:opacity-100"
            style={{
              fontFamily: 'Outfit, sans-serif',
              color: dark ? 'rgba(248,250,252,0.55)' : 'rgba(16,36,58,0.55)',
            }}
          >
            {l.label}
          </a>
        ))}
      </div>

      {/* CTA */}
      <a
        href="#close"
        className="text-xs font-bold tracking-[0.2em] uppercase px-5 py-2.5 rounded-full transition-all hover:scale-105 no-underline"
        style={{
          fontFamily: 'Outfit, sans-serif',
          background: activeSection >= 3 ? '#8b5cf6' : '#10b981',
          color: '#fff',
          boxShadow: activeSection >= 3
            ? '0 0 20px rgba(139,92,246,0.4)'
            : '0 0 20px rgba(16,185,129,0.4)',
        }}
      >
        Begin
      </a>
    </motion.nav>
  );
}
