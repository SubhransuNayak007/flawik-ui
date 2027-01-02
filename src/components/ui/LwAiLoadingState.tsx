// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useEffect, useState } from 'react';
const STEPS = ['Scanning index', 'Ranking tokens', 'Composing answer'];
export function AiLoadingState() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep(s => (s + 1) % STEPS.length), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 shadow-sm">
      <div className="grid grid-cols-3 gap-0.5">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className={`h-1.5 w-1.5 rounded-[1px] transition-opacity duration-300 ${(i + step) % 3 === 0 ? 'bg-[var(--component-accent-fill)] opacity-100' : 'bg-[var(--border-strong)] opacity-40'}`} />
        ))}
      </div>
      <span className="text-[13px] font-medium text-[var(--text-primary)]">{STEPS[step]}</span>
    </div>
  );
}
export default AiLoadingState;