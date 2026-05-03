import { useState, useCallback } from 'react';

export interface AetherComment {
  id: string;
  promptId: string;
  text: string;
  authorName: string;
  authorPicture?: string;
  createdAt: string;
}

function readSet(key: string): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(key) ?? '[]')); }
  catch { return new Set(); }
}
function writeSet(key: string, s: Set<string>) {
  localStorage.setItem(key, JSON.stringify([...s]));
}
function readRecord<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback; }
  catch { return fallback; }
}

export function useLocalStore() {
  const [liked, setLiked] = useState<Set<string>>(() => readSet('aether_likes'));
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>(
    () => readRecord('aether_like_counts', {})
  );
  const [saved, setSaved] = useState<Set<string>>(() => readSet('aether_saved'));
  const [collections, setCollections] = useState<Record<string, string[]>>(
    () => readRecord('aether_collections', {})
  );
  const [credits, setCredits] = useState<number>(() => {
    const v = localStorage.getItem('aether_credits');
    return v ? parseInt(v, 10) : 100;
  });

  // reactions: promptId → { emoji → count }
  const [reactions, setReactions] = useState<Record<string, Record<string, number>>>(
    () => readRecord('aether_reactions', {})
  );
  // myReactions: promptId → emoji I picked
  const [myReactions, setMyReactions] = useState<Record<string, string>>(
    () => readRecord('aether_my_reactions', {})
  );
  // comments: promptId → AetherComment[]
  const [comments, setComments] = useState<Record<string, AetherComment[]>>(
    () => readRecord('aether_comments', {})
  );
  // following: set of user_names the current user follows
  const [following, setFollowing] = useState<Set<string>>(() => readSet('aether_following'));

  /* ── Likes ── */
  const toggleLike = useCallback((id: string) => {
    setLiked(prev => {
      const next = new Set(prev);
      const wasLiked = next.has(id);
      wasLiked ? next.delete(id) : next.add(id);
      writeSet('aether_likes', next);
      setLikeCounts(counts => {
        const updated = { ...counts, [id]: (counts[id] ?? 0) + (wasLiked ? -1 : 1) };
        if (updated[id] < 0) updated[id] = 0;
        localStorage.setItem('aether_like_counts', JSON.stringify(updated));
        return updated;
      });
      return next;
    });
  }, []);

  const getLikes = useCallback((id: string, base = 0) => {
    return Math.max(0, base + (likeCounts[id] ?? 0));
  }, [likeCounts]);

  const isLiked = useCallback((id: string) => liked.has(id), [liked]);

  /* ── Saves ── */
  const toggleSave = useCallback((id: string) => {
    setSaved(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      writeSet('aether_saved', next);
      return next;
    });
  }, []);

  const isSaved = useCallback((id: string) => saved.has(id), [saved]);

  /* ── Collections ── */
  const addToCollection = useCallback((name: string, promptId: string) => {
    setCollections(prev => {
      const updated = { ...prev, [name]: [...(prev[name] ?? []), promptId] };
      localStorage.setItem('aether_collections', JSON.stringify(updated));
      return updated;
    });
  }, []);

  /* ── Credits ── */
  const spendCredits = useCallback((amount: number) => {
    setCredits(prev => {
      const next = Math.max(0, prev - amount);
      localStorage.setItem('aether_credits', String(next));
      return next;
    });
  }, []);

  const earnCredits = useCallback((amount: number) => {
    setCredits(prev => {
      const next = prev + amount;
      localStorage.setItem('aether_credits', String(next));
      return next;
    });
  }, []);

  /* ── Reactions ── */
  const toggleReaction = useCallback((promptId: string, emoji: string) => {
    setMyReactions(prev => {
      const current = prev[promptId];
      const removing = current === emoji;
      const next = { ...prev };
      if (removing) delete next[promptId];
      else next[promptId] = emoji;
      localStorage.setItem('aether_my_reactions', JSON.stringify(next));

      setReactions(r => {
        const promptReactions = { ...(r[promptId] ?? {}) };
        if (current) {
          promptReactions[current] = Math.max(0, (promptReactions[current] ?? 1) - 1);
          if (promptReactions[current] === 0) delete promptReactions[current];
        }
        if (!removing) {
          promptReactions[emoji] = (promptReactions[emoji] ?? 0) + 1;
        }
        const updated = { ...r, [promptId]: promptReactions };
        localStorage.setItem('aether_reactions', JSON.stringify(updated));
        return updated;
      });

      return next;
    });
  }, []);

  const getReactions = useCallback((promptId: string) => {
    return reactions[promptId] ?? {};
  }, [reactions]);

  const getMyReaction = useCallback((promptId: string) => {
    return myReactions[promptId] ?? null;
  }, [myReactions]);

  /* ── Comments ── */
  const addComment = useCallback((promptId: string, text: string, authorName: string, authorPicture?: string) => {
    const comment: AetherComment = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      promptId,
      text: text.trim(),
      authorName,
      authorPicture,
      createdAt: new Date().toISOString(),
    };
    setComments(prev => {
      const updated = { ...prev, [promptId]: [...(prev[promptId] ?? []), comment] };
      localStorage.setItem('aether_comments', JSON.stringify(updated));
      return updated;
    });
    return comment;
  }, []);

  const getComments = useCallback((promptId: string): AetherComment[] => {
    return comments[promptId] ?? [];
  }, [comments]);

  const getCommentCount = useCallback((promptId: string) => {
    return (comments[promptId] ?? []).length;
  }, [comments]);

  /* ── Following ── */
  const followUser = useCallback((userName: string) => {
    setFollowing(prev => {
      const next = new Set(prev);
      next.add(userName);
      writeSet('aether_following', next);
      return next;
    });
  }, []);

  const unfollowUser = useCallback((userName: string) => {
    setFollowing(prev => {
      const next = new Set(prev);
      next.delete(userName);
      writeSet('aether_following', next);
      return next;
    });
  }, []);

  const isFollowing = useCallback((userName: string) => following.has(userName), [following]);

  const getFollowing = useCallback(() => [...following], [following]);

  return {
    toggleLike, getLikes, isLiked,
    toggleSave, isSaved, saved,
    collections, addToCollection,
    credits, spendCredits, earnCredits,
    toggleReaction, getReactions, getMyReaction,
    addComment, getComments, getCommentCount,
    followUser, unfollowUser, isFollowing, getFollowing,
  };
}
