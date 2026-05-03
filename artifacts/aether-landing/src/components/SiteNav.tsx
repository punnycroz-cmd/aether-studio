import { motion } from 'framer-motion';
import { Link, useLocation } from 'wouter';

const mascotImg = `${import.meta.env.BASE_URL}assets/mascot.png`;

const TABS = [
  { label: 'The Forge', path: '/forge'    },
  { label: 'Vault',     path: '/vault'    },
  { label: 'Discover',  path: '/discover' },
];

export function SiteNav({ activeSection = 0 }: { activeSection?: number }) {
  const [location] = useLocation();
  const isLanding  = location === '/';

  const dark = !isLanding || (activeSection !== 2 && activeSection !== 4);
  const textBase = dark ? 'rgba(248,250,252,0.5)' : 'rgba(16,36,58,0.5)';
  const brandColor = dark ? '#F6E3BA' : '#6D542F';

  const ctaAccent = isLanding
    ? (activeSection >= 3 ? '#8b5cf6' : '#10b981')
    : '#8b5cf6';
  const ctaGlow = ctaAccent === '#8b5cf6'
    ? 'rgba(139,92,246,0.4)'
    : 'rgba(16,185,129,0.4)';

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 py-4"
      style={{
        background: dark ? 'rgba(8,12,24,0.65)' : 'rgba(255,255,255,0.5)',
        backdropFilter: 'blur(16px)',
        borderBottom: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.07)',
      }}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
    >
      {/* Brand */}
      <Link href="/" className="flex items-center gap-3 no-underline">
        <img src={mascotImg} alt="Aether Studio" className="w-8 h-8 object-contain" />
        <span
          className="text-sm font-semibold tracking-[0.25em] uppercase"
          style={{ fontFamily: 'Cinzel, serif', color: brandColor }}
        >
          Aether Studio
        </span>
      </Link>

      {/* Tabs */}
      <div className="hidden md:flex items-center gap-1 p-1 rounded-2xl"
        style={{ background: dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)', border: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)' }}>
        {TABS.map((tab) => {
          const active = location === tab.path;
          const tabAccent = tab.path === '/forge' ? '#10b981'
                          : tab.path === '/vault'   ? '#F6E3BA'
                          : '#8b5cf6';
          return (
            <Link key={tab.path} href={tab.path}>
              <motion.div
                className="relative px-5 py-2 rounded-xl cursor-pointer transition-all duration-300"
                style={{
                  background: active ? `${tabAccent}18` : 'transparent',
                  border: active ? `1px solid ${tabAccent}44` : '1px solid transparent',
                }}
                whileHover={{ background: `${tabAccent}12` }}
              >
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ fontFamily: 'Outfit, sans-serif', color: active ? tabAccent : textBase, transition: 'color 0.3s' }}
                >
                  {tab.label}
                </span>
                {active && (
                  <motion.div
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full"
                    style={{ background: tabAccent, width: '40%' }}
                    layoutId="tab-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* CTA */}
      <Link href="/forge">
        <motion.div
          className="text-xs font-bold tracking-[0.2em] uppercase px-5 py-2.5 rounded-full text-white cursor-pointer"
          style={{ fontFamily: 'Outfit, sans-serif', background: ctaAccent, boxShadow: `0 0 18px ${ctaGlow}`, transition: 'background 0.4s, box-shadow 0.4s' }}
          whileHover={{ scale: 1.05, boxShadow: `0 0 28px ${ctaGlow}` }}
          whileTap={{ scale: 0.97 }}
        >
          Begin
        </motion.div>
      </Link>
    </motion.nav>
  );
}
