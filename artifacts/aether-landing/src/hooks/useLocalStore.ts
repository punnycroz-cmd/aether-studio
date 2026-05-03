import { useState, useCallback } from 'react';

function readSet(key: string): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(key) ?? '[]')); }
  catch { return new Set(); }
}
function writeSet(key: string, s: Set<string>) {
  localStorage.setItem(key, JSON.stringify([...s]));
}
function readRecord(key: string): Record<string, number> {
  try { return JSON.parse(localStorage.getItem(key) ?? '{}'); }
  catch { return {}; }
}

export function useLocalStore() {
  const [liked, setLiked] = useState<Set<string>>(() => readSet('aether_likes'));
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>(() => readRecord('aether_like_counts'));
  const [saved, setSaved] = useState<Set<string>>(() => readSet('aether_saved'));
  const [collections, setCollections] = useState<Record<string, string[]>>(() => {
    try { return JSON.parse(localStorage.getItem('aether_collections') ?? '{}'); }
    catch { return {}; }
  });
  const [credits, setCredits] = useState<number>(() => {
    const v = localStorage.getItem('aether_credits');
    return v ? parseInt(v, 10) : 100;
  });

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

  const toggleSave = useCallback((id: string) => {
    setSaved(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      writeSet('aether_saved', next);
      return next;
    });
  }, []);

  const isSaved = useCallback((id: string) => saved.has(id), [saved]);

  const addToCollection = useCallback((name: string, promptId: string) => {
    setCollections(prev => {
      const updated = { ...prev, [name]: [...(prev[name] ?? []), promptId] };
      localStorage.setItem('aether_collections', JSON.stringify(updated));
      return updated;
    });
  }, []);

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

  return {
    toggleLike, getLikes, isLiked,
    toggleSave, isSaved, saved,
    collections, addToCollection,
    credits, spendCredits, earnCredits,
  };
}
