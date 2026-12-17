import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface Profile {
  id: string;
  name: string;
  role: 'admin' | 'student';
  avatar_url?: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  profileError: string | null;
  isAdmin: boolean;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  profile: null,
  profileError: null,
  isAdmin: false,
  loading: true,
  refreshProfile: async () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);

  // 1. Track Supabase auth session
  useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthReady(true);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data: { session: initialSession } }) => {
      if (!mounted) return;
      setSession(initialSession);
      setUser(initialSession?.user ?? null);
      setAuthReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      setAuthReady(true);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const loadProfileForUser = async (userId: string) => {
    setProfileError(null);
    const { data, error } = await supabase
      .from('profiles')
      .select('id, name, role, avatar_url')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching profile:', error.message);
      setProfile(null);
      setProfileError(error.message);
    } else {
      setProfile((data as Profile) ?? null);
    }
    setLoadedUserId(userId);
  };

  // 2. Fetch profile whenever user.id changes
  useEffect(() => {
    let cancelled = false;

    if (!user?.id) {
      setProfile(null);
      setProfileError(null);
      setLoadedUserId(null);
      return;
    }

    (async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, name, role, avatar_url')
        .eq('id', user.id)
        .maybeSingle();

      if (cancelled) return;
      if (error) {
        console.error('Error fetching profile:', error.message);
        setProfile(null);
        setProfileError(error.message);
      } else {
        setProfile((data as Profile) ?? null);
        setProfileError(null);
      }
      setLoadedUserId(user.id);
    })();

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  const refreshProfile = async () => {
    if (user?.id) {
      setLoadedUserId(null);
      await loadProfileForUser(user.id);
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setProfile(null);
    setProfileError(null);
    setLoadedUserId(null);
  };

  // Loading stays true until BOTH auth is ready AND profile for current user.id has loaded
  const loading = !authReady || (Boolean(user?.id) && loadedUserId !== user?.id);
  const isAdmin = profile?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{ user, session, profile, profileError, isAdmin, loading, refreshProfile, signOut }}
    >
      {children}
    </AuthContext.Provider>
  );
};
