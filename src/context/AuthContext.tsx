import { createContext, useContext, useEffect, useState } from 'react';
import type { User } from '@/types';

type AuthContextValue = {
  user: User | null;
  loginWithGoogle: () => void;
  loginWithFacebook: () => void;
  loginAsGuest: (name: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'hisaab-pk:user';

export function AuthProvider({ children }: { children: any }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch (e: any) {
      console.warn('Failed to read user', e.message);
    }
  }, []);

  function persist(u: User | null) {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(STORAGE_KEY);
  }

  function loginWithGoogle() {
    // Demo OAuth — in a real app this would redirect to Google.
    persist({
      id: 'g-' + Date.now(),
      name: 'Ahmed Khan',
      email: 'ahmed.khan@gmail.com',
      avatarUrl: 'https://ui-avatars.com/api/?name=Ahmed+Khan&background=047857&color=fff',
      provider: 'google',
    });
  }

  function loginWithFacebook() {
    persist({
      id: 'f-' + Date.now(),
      name: 'Fatima Sheikh',
      email: 'fatima.sheikh@facebook.com',
      avatarUrl: 'https://ui-avatars.com/api/?name=Fatima+Sheikh&background=1877f2&color=fff',
      provider: 'facebook',
    });
  }

  function loginAsGuest(name: string) {
    const safe = name.trim() || 'Guest User';
    persist({
      id: 'guest-' + Date.now(),
      name: safe,
      email: 'guest@hisaab.pk',
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(safe)}&background=f59e0b&color=fff`,
      provider: 'guest',
    });
  }

  function logout() {
    persist(null);
  }

  return (
    <AuthContext.Provider value={{ user, loginWithGoogle, loginWithFacebook, loginAsGuest, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
