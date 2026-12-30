import React, { useState } from 'react';
import { Check } from 'lucide-react';

/**
 * TwentyFirstNewsletter — clean compact subscription card confirming submission inline.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstNewsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <div className="w-full max-w-[310px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Weekly component notes</h3>
      <p className="mt-1 text-[12px] text-[var(--text-secondary)]">New UI primitives and design tokens.</p>
      {done ? (
        <div className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--component-accent)]">
          <Check className="h-4 w-4" aria-hidden="true" /> Subscribed {email}
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); if (email.trim()) setDone(true); }} className="mt-3 flex gap-1.5">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@library.ui" className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-1.5 text-[12px] text-[var(--text-primary)] outline-none focus:border-[var(--component-accent)]" />
          <button type="submit" className="rounded-xl bg-[var(--component-accent-fill)] px-3 py-1.5 text-[12px] font-semibold text-white">Join</button>
        </form>
      )}
    </div>
  );
}
