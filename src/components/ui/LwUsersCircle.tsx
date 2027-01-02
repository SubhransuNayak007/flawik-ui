// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React from 'react';
export function LwUsersCircle() {
  return (
    <div className="flex items-center -space-x-2.5">
      {['M', 'B', 'P', 'N', '+12'].map((ch, i) => (
        <span key={ch} className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--surface)] text-[11px] font-semibold ${i === 4 ? 'bg-[var(--component-accent-fill)] text-white' : 'bg-neutral-900 text-white'}`}>
          {ch}
        </span>
      ))}
    </div>
  );
}
export default LwUsersCircle;
