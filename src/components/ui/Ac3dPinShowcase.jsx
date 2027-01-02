import React from 'react';
import { Cat } from 'lucide-react';
import Ac3dPin from './Ac3dPin';

export default function Ac3dPinShowcase() {
  return (
    <div className="flex h-full min-h-[300px] w-full items-center justify-center p-6">
      <Ac3dPin title="flawik.dev/cats/mochi" className="w-full max-w-[290px]">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Mochi Archive
            </span>
            <Cat className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Cataloged nap spots, sunlit window ledges, and cardboard box dimensions across the library.
          </p>
          <div className="mt-1 h-24 w-full rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] text-[var(--text-subtle)]">
              <span>Window Ledge #04</span>
              <span className="font-semibold text-[var(--component-accent,#007aff)]">Active</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
              <div
                className="h-full w-full origin-left rounded-full bg-[var(--component-accent,#007aff)]"
                style={{ transform: 'scaleX(0.76)' }}
              />
            </div>
          </div>
        </div>
      </Ac3dPin>
    </div>
  );
}
