import React from 'react';
import TiltPanel from './TiltPanel';

export default function TiltPanelShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <TiltPanel rotationFactor={12} className="w-[290px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-md">
        <p className="text-[12px] font-semibold text-[var(--component-accent)]">Member pass</p>
        <h3 className="mt-2 text-[20px] font-semibold text-[var(--text-primary)]">Miso the Tabby</h3>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">Sunlit windowsill access, Row 04</p>
      </TiltPanel>
    </div>
  );
}
