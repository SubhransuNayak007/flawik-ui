import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

/**
 * KokonutAccountCard — crisp monochrome member profile summary card with live tier toggle.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAccountCard() {
  const [active, setActive] = useState(true);
  return (
    <div className="w-full max-w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-[14px] font-semibold text-white">M</span>
          <div>
            <p className="text-[14px] font-semibold text-[var(--text-primary)]">Miso</p>
            <p className="text-[12px] text-[var(--text-secondary)]">Curator account</p>
          </div>
        </div>
        <ShieldCheck className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
        <span className="text-[12px] text-[var(--text-secondary)]">{active ? 'Active access' : 'Paused'}</span>
        <button type="button" onClick={() => setActive((v) => !v)} className="rounded-lg bg-[var(--sunken)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)]">
          {active ? 'Pause' : 'Resume'}
        </button>
      </div>
    </div>
  );
}
