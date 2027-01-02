// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React from 'react';
export function LwFancyCards() {
  return (
    <div className="grid w-full max-w-[340px] grid-cols-2 gap-2.5">
      {[{ t: 'Tokens', d: 'Pure grey ramp' }, { t: 'Motion', d: 'Spring physics' }].map((c) => (
        <div key={c.t} className="group relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 transition-transform hover:-translate-y-1">
          <span className="pointer-events-none absolute -right-4 -top-4 h-12 w-12 rounded-full bg-[var(--component-accent)]/15 transition-transform group-hover:scale-150" />
          <p className="relative text-[13px] font-semibold text-[var(--text-primary)]">{c.t}</p>
          <p className="relative mt-1 text-[11px] text-[var(--text-secondary)]">{c.d}</p>
        </div>
      ))}
    </div>
  );
}
export default LwFancyCards;
