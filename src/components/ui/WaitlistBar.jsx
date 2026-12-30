import React, { useState } from 'react';
import { Check } from 'lucide-react';

/**
 * WaitlistBar — sleek inline email capture pill transitioning cleanly into confirmation state.
 * Adapted from serafimcloud/21st and shadcn-labs/startercn (MIT).
 */
export default function WaitlistBar() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
  };

  if (joined) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--component-accent)] bg-[var(--component-accent)]/10 px-5 py-2.5 text-[13px] font-semibold text-[var(--component-accent)]">
        <Check className="h-4 w-4" aria-hidden="true" />
        Added {email}
        <button type="button" onClick={() => { setJoined(false); setEmail(''); }} className="ml-2 text-[11px] underline">
          Reset
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex w-full max-w-[330px] items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-sm">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="miso@library.ui"
        className="min-w-0 flex-1 bg-transparent px-3 text-[13px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)]"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-[var(--component-accent-fill)] px-4 py-1.5 text-[13px] font-semibold text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
      >
        Join
      </button>
    </form>
  );
}
