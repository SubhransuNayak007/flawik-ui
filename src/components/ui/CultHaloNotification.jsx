import React, { useState } from 'react';
import { Bell, X } from 'lucide-react';

/**
 * CultHaloNotification — crisp halo-bordered notification toast card with restore button.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloNotification() {
  const [open, setOpen] = useState(true);
  return open ? (
    <div className="flex w-full max-w-[330px] items-start gap-3 rounded-2xl border border-[var(--component-accent)]/40 bg-[var(--surface)] p-4 shadow-[0_0_24px_rgba(0,122,255,0.12)]">
      <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[var(--component-accent)]" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold text-[var(--text-primary)]">Windowsill ready</p>
        <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">East corner reached morning nap warmth.</p>
      </div>
      <button type="button" aria-label="Dismiss" onClick={() => setOpen(false)}><X className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" /></button>
    </div>
  ) : (
    <button type="button" onClick={() => setOpen(true)} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[12px] font-semibold text-[var(--text-primary)]">
      Restore notification
    </button>
  );
}
