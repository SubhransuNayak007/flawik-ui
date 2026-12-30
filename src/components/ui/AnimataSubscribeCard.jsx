import React, { useState } from 'react';
import { Check, Mail } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataSubscribeCard — clean monochrome newsletter signup card with email
 * validation and confirmation state.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataSubscribeCard({ className = '' }) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setDone(true);
  };

  return (
    <div className={`w-full max-w-[380px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[var(--component-accent)]/12 text-[var(--component-accent)]">
          <Mail className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Weekly component digest</p>
          <p className="text-[11px] text-[var(--text-secondary)]">New reactive React recipes every Friday</p>
        </div>
      </div>

      {done ? (
        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[var(--component-accent)]/12 px-3.5 py-2.5 text-[12px] font-semibold text-[var(--component-accent)]">
          <Check className="h-4 w-4" />
          Subscribed {email}
        </div>
      ) : (
        <form onSubmit={submit} className="mt-4 flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="miso@flawik.dev"
            aria-label="Email address"
            className={`min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] ${FOCUS}`}
          />
          <button
            type="submit"
            className={`shrink-0 rounded-xl bg-[var(--component-accent-fill)] px-4 py-2 text-[12px] font-semibold text-white ${FOCUS}`}
          >
            Join
          </button>
        </form>
      )}
    </div>
  );
}
