import React, { useState } from 'react';
import GlassButton from './GlassButton';
import GlassDrawer from './GlassDrawer';

export default function GlassDrawerShowcase() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassButton variant="glass" onClick={() => setOpen(true)}>
        Open glass drawer
      </GlassButton>
      <GlassDrawer open={open} onClose={() => setOpen(false)} title="Cat shelf details">
        <div className="flex flex-col gap-3 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
          <p>Three cats currently rotate across the east windowsill and reading rug.</p>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3.5 text-[var(--text-primary)]">
            <p className="font-semibold">Next treat reminder</p>
            <p className="mt-0.5 text-[12.5px] text-[var(--text-subtle)]">Today at 18:00</p>
          </div>
        </div>
      </GlassDrawer>
    </div>
  );
}
