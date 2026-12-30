import React, { useState } from 'react';

/**
 * CossAlertDialog — accessible destructive-action confirmation modal preview.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossAlertDialog() {
  const [open, setOpen] = useState(true);
  const [status, setStatus] = useState('Active');
  return open ? (
    <div role="alertdialog" aria-label="Archive note" className="w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-lg">
      <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Archive this nap log?</h3>
      <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">You can restore it anytime from the archive tab.</p>
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" onClick={() => setOpen(false)} className="rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]">Cancel</button>
        <button type="button" onClick={() => { setStatus('Archived'); setOpen(false); }} className="rounded-xl bg-[var(--component-accent-fill)] px-3.5 py-1.5 text-[12px] font-semibold text-white">Archive</button>
      </div>
    </div>
  ) : (
    <button type="button" onClick={() => { setStatus('Active'); setOpen(true); }} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)]">
      Status: {status} (Open)
    </button>
  );
}
