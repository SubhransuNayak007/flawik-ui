import React, { useState } from 'react';
import MagneticWrap from './MagneticWrap';

export default function MagneticWrapShowcase() {
  const [clicks, setClicks] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <MagneticWrap intensity={0.35}>
        <button
          type="button"
          onClick={() => setClicks((n) => n + 1)}
          className="rounded-full bg-[var(--component-accent-fill)] px-6 py-3 text-[14px] font-semibold text-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
        >
          Magnetic pill
        </button>
      </MagneticWrap>
      <p className="text-[12px] text-[var(--text-secondary)]">Clicked {clicks} times</p>
    </div>
  );
}
