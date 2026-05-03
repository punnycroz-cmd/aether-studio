import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const CARDS = [
  { w: '18%', top: '10%', left: '6%', delay: 0, bg: 'linear-gradient(135deg,#1e1b4b,#4c1d95)', ar: 0.78 },
  { w: '22%', top: '5%', left: '26%', delay: 0.07, bg: 'linear-gradient(135deg,#064e3b,#047857)', ar: 1.0 },
  { w: '16%', top: '14%', left: '51%', delay: 0.14, bg: 'linear-gradient(135deg,#1e1b4b,#7c3aed)', ar: 0.9 },
  { w: '20%', top: '8%', left: '70%', delay: 0.21, bg: 'linear-gradient(135deg,#065f46,#34d399)', ar: 0.85 },
];

export function DiscoverSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.35 });

  return (
    <section
      id="discover"
      data-section="3"
      ref={ref}
      className="relative w-full overflow-hidden flex flex-col items-center"
      style={{ height: '100svh', minHeight: 600, background: '#080c1a' }}
    >
      {/* Purple radial glows */}
      <motion.div
        className="absolute rounded-full blur-[100px] pointer-events-none"
        style={{
          width: '60vw', height: '60vw',
          top: '-20%', left: '20%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.18), transparent 70%)',
        }}
        animate={{ scale: [1, 1.15, 1], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full blur-[80px] pointer-events-none"
        style={{
          width: '40vw', height: '40vw',
          bottom: '-10%', right: '10%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.12), transparent 70%)',
        }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Floating image cards */}
      {CARDS.map((card, i) => (
        <motion.div
          key={i}
          className="absolute rounded-xl overflow-hidden"
          style={{ width: card.w, top: card.top, left: card.left, aspectRatio: card.ar }}
          initial={{ opacity: 0, y: 60, scale: 0.85 }}
          animate={inView ? {
            opacity: 1, scale: 1,
            y: [0, -10, 0],
          } : { opacity: 0, y: 60, scale: 0.85 }}
          transition={{
            opacity: { duration: 0.8, delay: card.delay, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 0.8, delay: card.delay, ease: [0.16, 1, 0.3, 1] },
            y: inView ? { duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 } : {},
          }}
        >
          <div className="w-full h-full" style={{ background: card.bg }} />
          {/* Shimmer overlay */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.06) 50%,transparent 100%)',
              backgroundSize: '200% 100%',
            }}
            animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear', delay: i * 0.4 }}
          />
          <div className="absolute inset-0 rounded-xl border" style={{ borderColor: 'rgba(139,92,246,0.22)' }} />
        </motion.div>
      ))}

      {/* Headline at bottom */}
      <div className="absolute bottom-[14vh] left-0 right-0 flex flex-col items-center z-20">
        <motion.h2
          className="font-bold text-center tracking-widest leading-none"
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 'clamp(2rem, 4.5vw, 4.5rem)',
            color: '#fff',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        >
          Explore the{' '}
          <span style={{ color: '#8b5cf6' }}>Aether</span>
        </motion.h2>
        <motion.p
          className="mt-4 uppercase tracking-widest text-center"
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: 'clamp(0.65rem, 1.2vw, 0.95rem)',
            color: 'rgba(248,250,252,0.55)',
          }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
        >
          A living gallery of conjured visions
        </motion.p>

        {/* Accent line */}
        <motion.div
          className="mt-6"
          style={{
            height: 1,
            background: 'linear-gradient(90deg,transparent,rgba(139,92,246,0.55),transparent)',
          }}
          initial={{ width: 0, opacity: 0 }}
          animate={inView ? { width: '40vw', opacity: 1 } : { width: 0, opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        />
      </div>
    </section>
  );
}
