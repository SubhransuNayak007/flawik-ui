import React, { useState } from 'react';

/**
 * CultAppleWatchUltra — rugged titanium-bezel watch frame with digital crown and interactive mode toggle.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultAppleWatchUltra({
  className = '',
}) {
  const [mode, setMode] = useState('naps');

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <div className="relative flex h-[210px] w-[176px] flex-col justify-between rounded-[42px] border-[6px] border-[var(--border-strong)] bg-black p-4 text-white shadow-lg">
        <div className="flex items-center justify-between text-[11px] font-mono text-white/70">
          <span>09:41</span>
          <span className="text-[#4DA3FF]">CATS</span>
        </div>

        <div className="my-auto">
          <p className="text-[11px] text-white/65">
            {mode === 'naps' ? 'Afternoon Nap' : 'Shelf Patrol'}
          </p>
          <p className="font-mono text-[26px] font-semibold tracking-tight tabular-nums">
            {mode === 'naps' ? '2h 18m' : '1,420'}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-[#4DA3FF] transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${mode === 'naps' ? 0.78 : 0.56})` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMode((m) => (m === 'naps' ? 'patrol' : 'naps'))}
          className="w-full rounded-full bg-white/15 py-1 text-[11px] font-semibold text-white hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-[#4DA3FF]"
        >
          Switch metric
        </button>
      </div>
      <div
        aria-hidden="true"
        className="ml-0.5 h-10 w-2 rounded-r-md border border-l-0 border-[var(--border-strong)] bg-[var(--sunken)]"
      />
    </div>
  );
}
