// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
export function LwLiquidGlassAlertDialog() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full max-w-[300px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/65 p-4 backdrop-blur-xl shadow-md">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">Alert Dialog</span>
        <button type="button" onClick={() => setOpen(v => !v)} className="rounded-full bg-[var(--component-accent-fill)]/15 px-2.5 py-0.5 text-[11px] font-medium text-[var(--component-accent)]">{open ? 'Active' : 'Open'}</button>
      </div>
      {open && <p className="mt-2 text-[12px] leading-relaxed text-[var(--text-secondary)]">A confirmation dialog like the alerts on iPhone and Mac, on frosted glass.</p>}
    </div>
  );
}
export default LwLiquidGlassAlertDialog;