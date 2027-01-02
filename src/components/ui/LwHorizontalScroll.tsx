// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React from 'react';
export function LwHorizontalScroll() {
  return (
    <div className="flex w-full max-w-[380px] snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2">
      {['01 Index', '02 Tokens', '03 Glass', '04 Shaders', '05 Icons'].map((item) => (
        <div key={item} className="flex h-24 w-32 shrink-0 snap-start items-end rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 font-mono text-[11px] font-semibold text-[var(--text-primary)]">{item}</div>
      ))}
    </div>
  );
}
export default LwHorizontalScroll;
