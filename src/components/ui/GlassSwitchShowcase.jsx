import React, { useState } from 'react';
import GlassSwitch from './GlassSwitch';

export default function GlassSwitchShowcase() {
  const [purr, setPurr] = useState(true);
  const [zoomies, setZoomies] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="flex w-full max-w-[320px] flex-col gap-5 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold text-[var(--text-primary)]">Purr engine</span>
          <GlassSwitch checked={purr} onChange={setPurr} />
        </div>
        <div className="h-px bg-[var(--border)]" />
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold text-[var(--text-primary)]">3 AM zoomies</span>
          <GlassSwitch checked={zoomies} onChange={setZoomies} />
        </div>
      </div>
    </div>
  );
}
