import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { ShieldCheck, Lock, Mail } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { ACADEMY_CONFIG } from '../config/academy';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState('');

  const { user, profile, profileError, loading, refreshProfile, signOut } = useAuth();

  if (loading) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-nax-surface">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-600" />
      </div>
    );
  }

  // Redirect admins straight to the NAX Academy Admin Portal
  if (user) {
    if (profile?.role === 'admin') {
      return <Navigate to="/admin/academy" replace />;
    }
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-nax-surface px-4 py-12">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 shadow-lg text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-950">Admin Access Required</h1>
          <p className="text-sm text-slate-600">
            Signed in as <strong className="text-slate-900">{user.email}</strong>, but this account
            does not have admin privileges.
          </p>
          {profileError && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
              Profile lookup error: {profileError}
            </p>
          )}
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => refreshProfile()}
              className="nax-btn-primary w-full text-sm"
            >
              Recheck Admin Access
            </button>
            <button
              type="button"
              onClick={() => signOut()}
              className="nax-btn-secondary w-full text-sm"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setError('');

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;
    } catch (err: any) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-nax-surface px-4 py-12">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 shadow-xl shadow-slate-900/5">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-700 mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{ACADEMY_CONFIG.brandName} · Admin Portal</span>
        </div>

        <h1 className="text-2xl font-extrabold text-nax-navy">Admin Sign In</h1>
        <p className="text-sm text-slate-500 mt-1 mb-6">
          Sign in with your {ACADEMY_CONFIG.brandName} admin credentials to manage enrollments, waitlist leads,
          testimonials, student projects, and instructors.
        </p>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl text-sm mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={authLoading}
            className="nax-btn-primary w-full py-3 text-sm mt-2"
          >
            {authLoading ? 'Signing in...' : 'Sign In to Admin Portal'}
          </button>
        </form>
      </div>
    </div>
  );
};
