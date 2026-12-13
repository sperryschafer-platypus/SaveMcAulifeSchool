import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export function AdminLogin({ onSuccess, onClose }: { onSuccess: () => void; onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) {
      setError('Sign-in failed. Check the email and password, then try again.');
      return;
    }
    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/60 p-4 backdrop-blur-sm">
      <div className="animate-slide-down w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-black text-navy">Admin Login</h2>
          <button onClick={onClose} aria-label="Close" className="rounded-md p-2 text-navy-400 hover:bg-navy-50">
            ✕
          </button>
        </div>
        <p className="mt-2 text-sm text-navy-400">
          For campaign organizers only. Sign in to edit the live site content.
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-semibold text-navy">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-navy-200 px-4 py-2.5 text-[15px] text-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
              placeholder="organizer@example.org"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-semibold text-navy">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-navy-200 px-4 py-2.5 text-[15px] text-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
              placeholder="Your password"
            />
          </div>
          {error && (
            <p className="rounded-lg bg-crimson-50 px-4 py-3 text-sm font-semibold text-crimson">{error}</p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-lg bg-crimson px-5 py-3 text-base font-bold text-white transition hover:bg-crimson-dark disabled:opacity-50"
          >
            {busy ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
