// Original Flawik implementation crafted from the public Lightswind concept description (MIT).
import React, { useState } from 'react';
export function LwFloatingLabelInput() {
  const [val, setVal] = useState('');
  return (
    <div className="relative w-full max-w-[280px]">
      <input id="floating-label-input-in" value={val} onChange={e => setVal(e.target.value)} placeholder=" " className="peer w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 pb-2 pt-5 text-[13px] text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]" />
      <label htmlFor="floating-label-input-in" className="pointer-events-none absolute left-3.5 top-1.5 text-[10px] font-medium text-[var(--text-subtle)] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-[12px] peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-[var(--component-accent)]">Floating Label Input</label>
    </div>
  );
}
export default LwFloatingLabelInput;