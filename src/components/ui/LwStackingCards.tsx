// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
const LAYERS = ['01 Tokens', '02 Primitives', '03 Motion', '04 Catalog'];
export function LwStackingCards() {
  const [top, setTop] = useState(0);
  return (
    <div className="w-full max-w-[300px] space-y-1.5">
      {LAYERS.map((l, i) => (
        <button key={l} type="button" onClick={() => setTop(i)}
          className={`block w-full rounded-xl border px-4 py-2.5 text-left text-[12.5px] font-semibold transition-transform ${top === i ? 'scale-[1.03] border-[var(--component-accent)] bg-[var(--surface)] text-[var(--text-primary)] shadow-md' : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)]'}`}>
          {l}
        </button>
      ))}
    </div>
  );
}
export default LwStackingCards;
