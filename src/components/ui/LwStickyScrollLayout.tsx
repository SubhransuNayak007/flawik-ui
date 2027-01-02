// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
const STEPS = ['Select category', 'Inspect live demo', 'Copy clean TSX'];
export function LwStickyScrollLayout() {
  const [step, setStep] = useState(0);
  return (
    <div className="grid w-full max-w-[380px] grid-cols-2 gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="space-y-1.5">
        {STEPS.map((s, i) => (
          <button key={s} type="button" onClick={() => setStep(i)} className={`block w-full rounded-lg px-2.5 py-2 text-left text-[11.5px] ${step === i ? 'bg-[var(--component-accent-fill)] font-semibold text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'}`}>{s}</button>
        ))}
      </div>
      <div className="flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-neutral-950 p-3 text-white">
        <span className="font-mono text-[10px] text-neutral-400">STEP 0{step + 1}</span>
        <p className="text-[13px] font-semibold">{STEPS[step]}</p>
      </div>
    </div>
  );
}
export default LwStickyScrollLayout;
