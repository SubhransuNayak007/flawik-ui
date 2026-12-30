import React from 'react';
import IphoneMockup from './IphoneMockup';

export default function IphoneMockupShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <IphoneMockup>
        <div className="flex h-full flex-col justify-between p-4">
          <div>
            <p className="text-[11px] font-semibold text-[var(--component-accent)]">Flawik iOS</p>
            <p className="mt-1 text-[16px] font-semibold text-[var(--text-primary)]">Library</p>
            <p className="text-[12px] text-[var(--text-secondary)]">Ready offline</p>
          </div>
          <div className="space-y-1.5">
            <div className="rounded-lg bg-[var(--surface)] px-2.5 py-2 text-[12px] font-semibold text-[var(--text-primary)]">Liquid Glass</div>
            <div className="rounded-lg bg-[var(--surface)] px-2.5 py-2 text-[12px] font-semibold text-[var(--text-primary)]">Buttons</div>
          </div>
        </div>
      </IphoneMockup>
    </div>
  );
}
