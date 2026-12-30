import React, { useState } from 'react';
import { ShieldAlert, Unlock } from 'lucide-react';

/**
 * KokonutBreakGlass — two-step safety guard requiring users to lift glass cover before pressing.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutBreakGlass() {
  const [armed, setArmed] = useState(false);
  const [fired, setFired] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--sunken)] p-1.5">
        <button
          type="button"
          onClick={() => (armed ? setFired(true) : setArmed(true))}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-semibold ${
            fired ? 'bg-neutral-900 text-white' : armed ? 'bg-[var(--component-accent-fill)] text-white' : 'bg-[var(--surface)] text-[var(--text-primary)]'
          }`}
        >
          {armed ? <Unlock className="h-4 w-4" aria-hidden="true" /> : <ShieldAlert className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />}
          {fired ? 'Triggered' : armed ? 'Press to confirm' : 'Lift safety cover'}
        </button>
      </div>
      {(armed || fired) && (
        <button type="button" onClick={() => { setArmed(false); setFired(false); }} className="text-[11px] font-semibold text-[var(--text-secondary)]">
          Reset guard
        </button>
      )}
    </div>
  );
}
