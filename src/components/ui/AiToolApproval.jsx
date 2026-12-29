import React, { useState } from 'react';
import { Check, ShieldAlert, X } from 'lucide-react';

/**
 * AiToolApproval — interactive human-in-the-loop agent action card with
 * Approve / Deny confirmation state. Adapted from educlopez/smoothui (MIT).
 */
export default function AiToolApproval({ tool = 'update_cat_schedule', detail = 'Shift afternoon nap window from 14:00 to 14:30.' }) {
  const [status, setStatus] = useState('pending');

  return (
    <div className="w-full max-w-[400px] rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.3)]">
      <div className="flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[var(--border)] bg-[var(--elevated)] text-[var(--component-accent,#007aff)]">
          <ShieldAlert className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">Tool approval requested</p>
          <code className="mt-0.5 block truncate font-mono text-[12px] text-[var(--text-subtle)]">{tool}</code>
        </div>
      </div>
      <p className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3 text-[13px] text-[var(--text-secondary)]">
        {detail}
      </p>
      {status === 'pending' ? (
        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setStatus('denied')}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-[12.5px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <X className="h-3.5 w-3.5" /> Deny
          </button>
          <button
            type="button"
            onClick={() => setStatus('approved')}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-4 text-[12.5px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <Check className="h-3.5 w-3.5" /> Approve
          </button>
        </div>
      ) : (
        <div className="mt-4 flex items-center justify-between text-[12.5px]">
          <span className="font-semibold text-[var(--text-primary)]">
            {status === 'approved' ? 'Approved and executed' : 'Action denied'}
          </span>
          <button
            type="button"
            onClick={() => setStatus('pending')}
            className="cursor-pointer font-semibold text-[var(--component-accent,#007aff)] hover:underline"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
