import React from 'react';
import AndroidMockup from './AndroidMockup';

export default function AndroidMockupShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AndroidMockup>
        <div className="flex h-full flex-col justify-between p-4">
          <div>
            <p className="text-[11px] font-semibold text-[var(--component-accent)]">Nap tracker</p>
            <p className="mt-1 text-[16px] font-semibold text-[var(--text-primary)]">Miso</p>
            <p className="text-[12px] text-[var(--text-secondary)]">East windowsill</p>
          </div>
          <div className="rounded-xl bg-[var(--surface)] p-3 text-center">
            <p className="text-[22px] font-semibold tabular-nums text-[var(--text-primary)]">2h 14m</p>
            <p className="text-[11px] text-[var(--text-secondary)]">Uninterrupted rest</p>
          </div>
        </div>
      </AndroidMockup>
    </div>
  );
}
