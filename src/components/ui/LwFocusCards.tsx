// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
const CARDS = ['Index', 'Tokens', 'Motion', 'Glass'];
export function LwFocusCards() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="grid w-full max-w-[340px] grid-cols-2 gap-2.5">
      {CARDS.map((label, i) => (
        <div key={label} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}
          className={`flex h-24 items-end rounded-2xl border p-3.5 transition-all duration-200 ${active !== null && active !== i ? 'scale-[0.97] opacity-40 blur-[1px]' : 'border-[var(--border-strong)] bg-[var(--surface)] shadow-sm'} ${active === i ? 'border-[var(--component-accent)]' : 'border-[var(--border)] bg-[var(--sunken)]'}`}>
          <span className="text-[13px] font-semibold text-[var(--text-primary)]">{label}</span>
        </div>
      ))}
    </div>
  );
}
export default LwFocusCards;
