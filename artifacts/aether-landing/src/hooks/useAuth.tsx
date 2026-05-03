import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { apiFetch, GOOGLE_CLIENT_ID } from '../lib/api';

interface AetherUser {
  uid: string;
  email: string;
  name: string;
  picture?: string;
  isGuest?: boolean;
}

interface AuthCtx {
  user: AetherUser | null;
  loading: boolean;
  gisReady: boolean;
  handleGoogleCredential: (credential: string) => Promise<void>;
  continueAsGuest: () => void;
  signOut: () => Promise<void>;
}

const GUEST_USER: AetherUser = {
  uid: 'guest',
  email: 'guest@aether.local',
  name: 'Guest',
  isGuest: true,
};

const Ctx = createContext<AuthCtx>({
  user: null,
  loading: true,
  gisReady: false,
  handleGoogleCredential: async () => {},
  continueAsGuest: () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AetherUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [gisReady, setGisReady] = useState(false);

  const fetchMe = useCallback(async () => {
    try {
      const data = await apiFetch<{ user: AetherUser | null }>('/auth/me');
      setUser(data?.user ?? null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchMe(); }, [fetchMe]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const existingScript = document.getElementById('gsi-script');
    if (existingScript) { setGisReady(true); return; }
    const script = document.createElement('script');
    script.id = 'gsi-script';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => setGisReady(true);
    document.head.appendChild(script);
  }, []);

  const handleGoogleCredential = useCallback(async (credential: string) => {
    const data = await apiFetch<{ user: AetherUser }>('/auth/google', {
      method: 'POST',
      body: JSON.stringify({ id_token: credential }),
    });
    setUser(data.user);
  }, []);

  const continueAsGuest = useCallback(() => {
    setUser(GUEST_USER);
  }, []);

  const signOut = useCallback(async () => {
    await apiFetch('/auth/logout', { method: 'POST' }).catch(() => {});
    setUser(null);
  }, []);

  return (
    <Ctx.Provider value={{ user, loading, gisReady, handleGoogleCredential, continueAsGuest, signOut }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  return useContext(Ctx);
}
