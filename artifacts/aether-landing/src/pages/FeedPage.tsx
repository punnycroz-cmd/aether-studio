import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SiteNav } from '../components/SiteNav';
import { PromptCard } from '../components/PromptCard';
import { getThumb } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';
import { useLocalStore } from '../hooks/useLocalStore';
import { apiFetch } from '../lib/api';
import type { GalleryItem, GalleryResponse } from '../lib/types';

type FeedTab = 'for_you' | 'trending' | 'following';

interface LightboxState { item: GalleryItem; imgIdx: number }

export function FeedPage() {
  const { user } = useAuth();
  const { getFollowing } = useLocalStore();
  const [tab, setTab] = useState<FeedTab>('for_you');
  const [feed, setFeed] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [cursor, setCursor] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const loaderRef = useRef<HTMLDivElement>(null);

  const loadFeed = useCallback(async (reset = false) => {
    if (loading) return;
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: '24' });
      const cur = reset ? null : cursor;
      if (cur) params.set('before', String(cur));
      const data = await apiFetch<GalleryResponse>(`/public-gallery?${params}`);
      const items = (data.items ?? []).filter(item =>
        (item.images ?? []).some(img => img.status !== 'hidden' && img.status !== 'deleting')
      );
      const sorted = tab === 'trending'
        ? [...items].sort(() => Math.random() - 0.5)
        : items;
      setFeed(prev => {
        const merged = reset ? sorted : [...prev, ...sorted];
        const seen = new Set<string>();
        return merged.filter(it => seen.has(it.request_id) ? false : (seen.add(it.request_id), true));
      });
      setHasMore(data.has_more ?? false);
      setCursor(data.next_cursor ?? null);
    } catch { /* noop */ }
    finally { setLoading(false); }
  }, [cursor, loading, tab]);

  useEffect(() => {
    setFeed([]); setCursor(null); setHasMore(true);
    loadFeed(true);
  }, [tab]);

  useEffect(() => {
    if (!loaderRef.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting && hasMore && !loading) loadFeed(); }, { threshold: 0.1 });
    obs.observe(loaderRef.current);
    return () => obs.disconnect();
  }, [hasMore, loading, loadFeed]);

  function getImages(item: GalleryItem): string[] {
    const imgs = item.images ?? [];
    return imgs.filter(i => i.status !== 'hidden' && i.status !== 'deleting').map(i => i.r2_url ?? i.url ?? '').filter(Boolean);
  }

  const TABS: { id: FeedTab; label: string }[] = [
    { id: 'for_you',   label: 'For You'   },
    { id: 'trending',  label: 'Trending'  },
    { id: 'following', label: 'Following' },
  ];

  return (
    <div className="min-h-screen" style={{ background: '#07101c' }}>
      <SiteNav />
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 35% at 50% 0%, rgba(16,185,129,0.06), transparent 60%)',
      }} />

      <div className="pt-[80px] max-w-6xl mx-auto px-4 md:px-8 pb-20">

        {/* Header */}
        <motion.div className="pt-8 pb-6"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.4rem,3vw,2rem)', color: '#f8fafc', letterSpacing: '0.12em' }}>
                The <span style={{ color: '#10b981' }}>Aether</span> Feed
              </h1>
              <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', marginTop: 4, letterSpacing: '0.04em' }}>
                Visions forged by the community
              </p>
            </div>

            {/* Tabs */}
            <div className="flex p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              {TABS.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-200"
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    background: tab === t.id ? 'rgba(16,185,129,0.15)' : 'transparent',
                    color: tab === t.id ? '#10b981' : 'rgba(255,255,255,0.3)',
                    border: tab === t.id ? '1px solid rgba(16,185,129,0.3)' : '1px solid transparent',
                  }}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Following empty/filter states */}
        {(() => {
          const followed = getFollowing();
          const visibleFeed = tab === 'following'
            ? feed.filter(it => followed.includes(it.user_name ?? ''))
            : feed;

          if (tab === 'following' && followed.length === 0 && !loading) {
            return (
              <motion.div className="flex flex-col items-center gap-3 py-24"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div style={{ fontSize: '2rem' }}>👥</div>
                <p style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.12em', textAlign: 'center' }}>
                  You're not following anyone yet
                </p>
                <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.72rem', color: 'rgba(255,255,255,0.15)', textAlign: 'center', maxWidth: 300 }}>
                  Hover over any creator's name on a card and click to follow them
                </p>
              </motion.div>
            );
          }

          if (tab === 'following' && followed.length > 0 && visibleFeed.length === 0 && !loading) {
            return (
              <motion.div className="flex flex-col items-center gap-3 py-24"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div style={{ fontSize: '2rem' }}>🔮</div>
                <p style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.12em', textAlign: 'center' }}>
                  No recent work from the {followed.length} creator{followed.length > 1 ? 's' : ''} you follow
                </p>
                <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.72rem', color: 'rgba(255,255,255,0.15)', textAlign: 'center', maxWidth: 300 }}>
                  Try scrolling down in For You to load more posts
                </p>
              </motion.div>
            );
          }

          return (
            <motion.div
              className="grid gap-4"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              {visibleFeed.map((item, i) => (
                <motion.div key={item.request_id}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.4) }}>
                  <PromptCard
                    item={item}
                    baseLikes={Math.floor(Math.random() * 40)}
                    onClick={() => setLightbox({ item, imgIdx: 0 })}
                  />
                </motion.div>
              ))}
            </motion.div>
          );
        })()}

        {/* Loader sentinel */}
        <div ref={loaderRef} className="flex justify-center py-8">
          {loading && (
            <motion.div className="w-5 h-5 rounded-full border-2"
              style={{ borderColor: '#10b981 transparent transparent transparent' }}
              animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }} />
          )}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(12px)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}>
            <motion.div className="relative max-w-2xl w-full rounded-2xl overflow-hidden"
              style={{ background: '#080f1c', border: '1px solid rgba(255,255,255,0.08)' }}
              initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }}
              onClick={e => e.stopPropagation()}>
              {(() => {
                const imgs = getImages(lightbox.item);
                const src = imgs[lightbox.imgIdx] ?? getThumb(lightbox.item);
                return src ? <img src={src} alt="" className="w-full object-contain" style={{ maxHeight: '70vh' }} /> : null;
              })()}
              <div className="p-4">
                {lightbox.item.prompt && (
                  <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.82rem', color: 'rgba(248,250,252,0.6)', lineHeight: 1.65 }}>
                    {lightbox.item.prompt}
                  </p>
                )}
                <div className="flex items-center gap-2 mt-3">
                  <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
                    {lightbox.item.user_name} · {lightbox.item.model}
                  </span>
                </div>
              </div>
              <button onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.6)' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
