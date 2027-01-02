// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
export function LwFeedbackWidget() {
  const [score, setScore] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  return (
    <div className="w-full max-w-[290px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-sm">
      <p className="text-[13px] font-semibold text-[var(--text-primary)]">Was this page helpful?</p>
      <div className="mt-3 grid grid-cols-5 gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" onClick={() => { setScore(n); setSent(false); }}
            className={`rounded-lg border py-1.5 font-mono text-[12px] font-semibold transition-colors ${score === n ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white' : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}>
            {n}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[11px] text-[var(--text-subtle)]">{sent ? 'Thanks for the note.' : '1 low · 5 great'}</span>
        <button type="button" disabled={score === null} onClick={() => setSent(true)}
          className="rounded-lg bg-[var(--accent)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-contrast)] disabled:opacity-40">
          Send
        </button>
      </div>
    </div>
  );
}
export default LwFeedbackWidget;
