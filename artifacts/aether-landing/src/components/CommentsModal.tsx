import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocalStore } from '../hooks/useLocalStore';
import { useAuth } from '../hooks/useAuth';
import { getThumb } from '../lib/utils';
import type { GalleryItem } from '../lib/types';

const REACTIONS = [
  { emoji: '✨', label: 'Magic'     },
  { emoji: '🔥', label: 'Fire'      },
  { emoji: '👁️', label: 'Mesmerize' },
  { emoji: '💎', label: 'Rare'      },
  { emoji: '🌙', label: 'Ethereal'  },
];

function timeAgo(iso: string) {
  const ms = Date.now() - new Date(iso).getTime();
  const m = Math.floor(ms / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

interface CommentsModalProps {
  item: GalleryItem;
  onClose: () => void;
}

export function CommentsModal({ item, onClose }: CommentsModalProps) {
  const { user } = useAuth();
  const {
    toggleReaction, getReactions, getMyReaction,
    addComment, getComments,
    toggleLike, getLikes, isLiked,
  } = useLocalStore();

  const [text, setText] = useState('');
  const [authorName, setAuthorName] = useState(user?.name ?? '');
  const [submitted, setSubmitted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const comments = getComments(item.request_id);
  const reactionCounts = getReactions(item.request_id);
  const myReaction = getMyReaction(item.request_id);
  const thumb = getThumb(item);
  const accent = item.realm === 'star' ? '#8b5cf6' : '#10b981';
  const liked = isLiked(item.request_id);
  const likeCount = getLikes(item.request_id, 0);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  useEffect(() => {
    if (submitted && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      setSubmitted(false);
    }
  }, [submitted, comments.length]);

  function handleSubmit() {
    if (!text.trim()) return;
    const name = authorName.trim() || 'Anonymous Arcanist';
    addComment(item.request_id, text, name, user?.picture ?? undefined);
    setText('');
    setSubmitted(true);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit();
  }

  const totalReactions = Object.values(reactionCounts).reduce((a, b) => a + b, 0);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-0 md:p-6"
      style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(14px)' }}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full md:max-w-2xl flex flex-col rounded-t-3xl md:rounded-3xl overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #0c1627 0%, #080f1d 100%)',
          border: `1px solid ${accent}22`,
          boxShadow: `0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)`,
          maxHeight: '90vh',
        }}
        initial={{ y: 60, scale: 0.97, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 60, scale: 0.97, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={e => e.stopPropagation()}
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[1px]"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}60, transparent)` }} />

        {/* Header */}
        <div className="flex items-start gap-4 p-5 flex-shrink-0"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          {thumb && (
            <img src={thumb} alt="" className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
              style={{ border: `1px solid ${accent}30` }} />
          )}
          <div className="flex-1 min-w-0">
            {item.prompt && (
              <p style={{
                fontFamily: 'Outfit, sans-serif', fontSize: '0.82rem',
                color: 'rgba(248,250,252,0.65)', lineHeight: 1.55,
                display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                overflow: 'hidden', marginBottom: 6,
              }}>
                {item.prompt}
              </p>
            )}
            <div className="flex items-center gap-2">
              {item.user_picture ? (
                <img src={item.user_picture} alt="" className="w-4 h-4 rounded-full" />
              ) : (
                <div className="w-4 h-4 rounded-full flex items-center justify-center"
                  style={{ background: `${accent}20` }}>
                  <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.4rem', color: accent }}>
                    {(item.user_name ?? '?')[0]}
                  </span>
                </div>
              )}
              <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.62rem', color: 'rgba(255,255,255,0.3)' }}>
                {item.user_name ?? 'Arcanist'} · {item.model ?? 'Unknown model'}
              </span>
            </div>
          </div>

          {/* Like + close */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <motion.button
              onClick={() => toggleLike(item.request_id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
              style={{
                fontFamily: 'Outfit, sans-serif', fontSize: '0.65rem',
                color: liked ? '#f06292' : 'rgba(255,255,255,0.3)',
                background: liked ? 'rgba(240,98,146,0.1)' : 'rgba(255,255,255,0.04)',
                border: liked ? '1px solid rgba(240,98,146,0.25)' : '1px solid rgba(255,255,255,0.08)',
              }}
              whileTap={{ scale: 0.88 }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              {likeCount > 0 && <span>{likeCount}</span>}
            </motion.button>

            <button onClick={onClose}
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Reactions row */}
        <div className="px-5 py-4 flex-shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center justify-between mb-3">
            <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.58rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Reactions {totalReactions > 0 && `· ${totalReactions}`}
            </span>
            {myReaction && (
              <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.6rem', color: accent }}>
                You reacted {myReaction}
              </span>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            {REACTIONS.map(r => {
              const count = reactionCounts[r.emoji] ?? 0;
              const ismine = myReaction === r.emoji;
              return (
                <motion.button
                  key={r.emoji}
                  onClick={() => toggleReaction(item.request_id, r.emoji)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl"
                  style={{
                    background: ismine ? `${accent}14` : 'rgba(255,255,255,0.04)',
                    border: ismine ? `1px solid ${accent}40` : '1px solid rgba(255,255,255,0.08)',
                    cursor: 'pointer',
                    transition: 'all 0.18s',
                  }}
                  whileHover={{ scale: 1.06, background: `${accent}12` }}
                  whileTap={{ scale: 0.9 }}
                  title={r.label}
                >
                  <span className="text-base leading-none select-none">{r.emoji}</span>
                  {count > 0 && (
                    <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.7rem', color: ismine ? accent : 'rgba(255,255,255,0.4)' }}>
                      {count}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Comments list */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4 min-h-0"
          style={{ maxHeight: 320 }}>
          {comments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 gap-2">
              <div className="text-3xl opacity-30">💬</div>
              <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.78rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.12em' }}>
                No whispers yet
              </p>
              <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.65rem', color: 'rgba(255,255,255,0.12)' }}>
                Be the first to leave a mark on this vision
              </p>
            </div>
          ) : (
            <>
              {comments.map((c, i) => (
                <motion.div key={c.id}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i < 5 ? 0 : 0.1 }}>
                  {/* Avatar */}
                  {c.authorPicture ? (
                    <img src={c.authorPicture} alt="" className="w-7 h-7 rounded-xl object-cover flex-shrink-0"
                      style={{ border: `1px solid ${accent}30` }} />
                  ) : (
                    <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${accent}14`, border: `1px solid ${accent}25` }}>
                      <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', color: accent }}>
                        {c.authorName[0].toUpperCase()}
                      </span>
                    </div>
                  )}
                  {/* Bubble */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
                        {c.authorName}
                      </span>
                      <span style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.55rem', color: 'rgba(255,255,255,0.2)' }}>
                        {timeAgo(c.createdAt)}
                      </span>
                    </div>
                    <div className="px-3 py-2.5 rounded-xl rounded-tl-sm"
                      style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem', color: 'rgba(248,250,252,0.75)', lineHeight: 1.6, wordBreak: 'break-word' }}>
                        {c.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </>
          )}
        </div>

        {/* Comment input */}
        <div className="px-5 pb-5 pt-3 flex-shrink-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>

          {/* Author name if not signed in */}
          {(!user || user.isGuest) && (
            <input
              value={authorName}
              onChange={e => setAuthorName(e.target.value)}
              placeholder="Your name (optional)"
              className="w-full px-3 py-2 rounded-xl outline-none mb-2"
              style={{
                fontFamily: 'Outfit, sans-serif', fontSize: '0.75rem',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                color: '#f8fafc',
              }}
            />
          )}

          <div className="flex gap-2 items-end">
            {/* User avatar */}
            {user && !user.isGuest ? (
              user.picture ? (
                <img src={user.picture} alt="" className="w-7 h-7 rounded-xl object-cover flex-shrink-0"
                  style={{ border: `1px solid ${accent}35` }} />
              ) : (
                <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${accent}14`, border: `1px solid ${accent}25` }}>
                  <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', color: accent }}>
                    {(user.name ?? '?')[0].toUpperCase()}
                  </span>
                </div>
              )
            ) : (
              <div className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/>
                </svg>
              </div>
            )}

            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Leave your mark on this vision… (⌘↵ to send)"
                rows={2}
                className="w-full px-3 py-2.5 rounded-xl outline-none resize-none"
                style={{
                  fontFamily: 'Outfit, sans-serif', fontSize: '0.8rem', lineHeight: 1.55,
                  background: 'rgba(255,255,255,0.05)',
                  border: `1px solid ${text ? accent + '40' : 'rgba(255,255,255,0.08)'}`,
                  color: '#f8fafc',
                  transition: 'border-color 0.2s',
                }}
              />
            </div>

            <motion.button
              onClick={handleSubmit}
              disabled={!text.trim()}
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: text.trim() ? `linear-gradient(135deg, ${accent}, ${accent}99)` : 'rgba(255,255,255,0.05)',
                border: text.trim() ? `1px solid ${accent}50` : '1px solid rgba(255,255,255,0.08)',
                boxShadow: text.trim() ? `0 0 20px ${accent}40` : 'none',
                cursor: text.trim() ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s',
              }}
              whileHover={text.trim() ? { scale: 1.08 } : {}}
              whileTap={text.trim() ? { scale: 0.9 } : {}}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                stroke={text.trim() ? '#fff' : 'rgba(255,255,255,0.2)'} strokeWidth="2.5">
                <path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="M22 2 11 13"/>
              </svg>
            </motion.button>
          </div>

          <p style={{ fontFamily: 'Outfit, sans-serif', fontSize: '0.52rem', color: 'rgba(255,255,255,0.14)', marginTop: 6, letterSpacing: '0.06em' }}>
            Comments are stored locally · ⌘↵ to submit
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
