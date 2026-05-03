import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { apiFetch, GOOGLE_CLIENT_ID } from '../lib/api';

interface AetherUser {
  uid: string;
  email: string;
  name: string;
  picture?: string;
}

interface AuthCtx {
  user: AetherUser | null;
  loading: boolean;
  signInWithGoogle: () => void;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthCtx>({
  user: null,
  loading: true,
  signInWithGoogle: () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AetherUser | null>(null);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);

  const signInWithGoogle = useCallback(() => {
    const w = window as Window & {
      google?: {
        accounts: {
          id: {
            initialize: (opts: Record<string, unknown>) => void;
            prompt: () => void;
          };
        };
      };
    };
    if (!w.google?.accounts?.id) {
      alert('Google Sign-In is loading, please try again in a moment.');
      return;
    }
    w.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: async (response: { credential: string }) => {
        try {
          const data = await apiFetch<{ user: AetherUser }>('/auth/google', {
            method: 'POST',
            body: JSON.stringify({ id_token: response.credential }),
          });
          setUser(data.user);
        } catch (e) {
          console.error('Google auth failed', e);
          alert('Sign-in failed. Please try again.');
        }
      },
    });
    w.google.accounts.id.prompt();
  }, []);

  const signOut = useCallback(async () => {
    await apiFetch('/auth/logout', { method: 'POST' }).catch(() => {});
    setUser(null);
  }, []);

  return (
    <Ctx.Provider value={{ user, loading, signInWithGoogle, signOut }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth() {
  return useContext(Ctx);
}
