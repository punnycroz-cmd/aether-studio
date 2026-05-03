import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { useLocalStore } from '../hooks/useLocalStore';
import type { GalleryItem } from '../lib/types';

export function getThumb(item: GalleryItem): string | null {
  if (item.first_thumbnail) return item.first_thumbnail;
  const imgs = item.images ?? [];
  const visible = imgs.find(img => img.status !== 'hidden' && img.status !== 'deleting');
  if (visible) return visible.thumbnail_url ?? visible.r2_url ?? visible.url ?? null;
  return item.result?.image_urls?.[0] ?? null;
}

function timeAgo(iso?: string) {
  if (!iso) return '';
  const ms = Date.now() - new Date(iso).getTime();
  const m = Math.floor(ms / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

interface PromptCardProps {
  item: GalleryItem;
  onClick?: () => void;
  baseLikes?: number;
}

export function PromptCard({ item, onClick, baseLikes = 0 }: PromptCardProps) {
  const { toggleLike, getLikes, isLiked, toggleSave, isSaved } = useLocalStore();
  const [, navigate] = useLocation();
  const thumb = getThumb(item);
  const accent = item.realm === 'star' ? '#8b5cf6' : '#10b981';
  const liked = isLiked(item.request_id);
  const likeCount = getLikes(item.request_id, baseLikes);
  const savedItem = isSaved(item.request_id);

  function remix(e: React.MouseEvent) {
    e.stopPropagation();
    if (item.prompt) sessionStorage.setItem('forgePrompt', item.prompt);
    navigate('/forge');
  }

  function handleLike(e: React.MouseEvent) {
    e.stopPropagation();
    toggleLike(item.request_id);
  }

  function handleSave(e: React.MouseEvent) {
    e.stopPropagation();
    toggleSave(item.request_id);
  }

  function copyPrompt(e: React.MouseEvent) {
    e.stopPropagation();
    if (item.prompt) navigator.clipboard.writeText(item.prompt).catch(() => {});
  }

  return (
    <motion.div
      onClick={onClick}
      className="group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: `1px solid rgba(255,255,255,0.07)`,
        transition: 'border-color 0.3s',
      }}
      whileHover={{ borderColor: `${accent}44`, y: -2 }}
      transition={{ duration: 0.2 }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '4/3', background: 'rgba(0,0,0,0.4)' }}>
        {thumb ? (
          <img src={thumb} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="m3 9 5-5 4 4 3-3 6 6"/><circle cx="8.5" cy="8.5" r="1.5"/></svg>
          </div>
        )}

        {/* Realm badge */}
        <div className="absolute top-2 left-2">
          <span className="px-2 py-0.5 rounded-full backdrop-blur-sm"
            style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.5rem', letterSpacing: '0.18em', textTransform: 'uppercase', background: `${accent}22`, color: accent, border: `1px solid ${accent}40` }}>
            {item.realm === 'star' ? '★ Star' : '☀ Day'}
          </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ background: 'linear-gradient(to top, rgba(7,10,24,0.85) 0%, transparent 50%)' }}>
          <div className="absolute bottom-2 left-2 right-2 flex gap-1.5">
            <motion.button onClick={remix}
              className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg backdrop-blur-sm"
              style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', letterSpacing: '0.15em', textTransform: 'uppercase', background: `${accent}22`, color: accent, border: `1px solid ${accent}40` }}
              whileHover={{ background: `${accent}38` }} whileTap={{ scale: 0.95 }}>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83"/></svg>
              Remix
            </motion.button>
            <motion.button onClick={copyPrompt}
              className="px-2.5 py-1.5 rounded-lg backdrop-blur-sm"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.6)' }}
              whileHover={{ background: 'rgba(255,255,255,0.18)' }} whileTap={{ scale: 0.95 }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-3">
        {/* Prompt text */}
        {item.prompt && (
          <p style={{
            fontFamily: 'Outfit, sans-serif', fontSize: '0.75rem',
            color: 'rgba(248,250,252,0.65)', lineHeight: 1.5,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
            overflow: 'hidden', marginBottom: 8,
          }}>
            {item.prompt}
          </p>
        )}

        {/* Author row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {item.user_picture ? (
              <img src={item.user_picture} alt="" className="w-5 h-5 rounded-full object-cover" style={{ border: `1px solid ${accent}40` }} />
            ) : (
              <div className="w-5 h-5 rounded-full flex items-center justify-center"
                style={{ background: `${accent}20`, border: `1px solid ${accent}30` }}>
                <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.5rem', color: accent }}>
                  {(item.user_name ?? '?')[0].toUpperCase()}
                </span>
              </div>
            )}
            <div>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.05em' }}>
                {item.user_name ?? 'Arcanist'}
              </div>
              {item.model && (
                <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.5rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.08em' }}>
                  {item.model} · {timeAgo(item.created_at)}
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <motion.button onClick={handleSave}
              className="p-1 rounded-lg"
              style={{ color: savedItem ? '#f6c043' : 'rgba(255,255,255,0.2)', background: savedItem ? 'rgba(246,192,67,0.1)' : 'transparent' }}
              whileTap={{ scale: 0.85 }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill={savedItem ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            </motion.button>
            <motion.button onClick={handleLike}
              className="flex items-center gap-1 px-2 py-1 rounded-lg"
              style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: liked ? '#f06292' : 'rgba(255,255,255,0.25)', background: liked ? 'rgba(240,98,146,0.1)' : 'transparent', border: liked ? '1px solid rgba(240,98,146,0.25)' : '1px solid transparent' }}
              whileTap={{ scale: 0.85 }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              {likeCount > 0 && likeCount}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
