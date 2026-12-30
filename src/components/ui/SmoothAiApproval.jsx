import React, { useState } from 'react';
import { Check, RotateCcw, ShieldAlert, X } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothAiApproval — human-in-the-loop agent approval card displaying a
 * proposed command with Approve, Deny, and Reset states.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothAiApproval({ className = '' }) {
  const [status, setStatus] = useState('pending');

  return (
    <div className={`w-full max-w-[420px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-start gap-2.5 pb-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[var(--component-accent)]/12 text-[var(--component-accent)]">
          <ShieldAlert className="h-4.5 w-4.5" />
        </span>
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Approve registry update?</p>
          <p className="text-[12px] text-[var(--text-secondary)]">Agent wants to regenerate manifests for 465 components.</p>
        </div>
      </div>

      <pre className="overflow-x-auto rounded-2xl border border-[#262626] bg-[#0A0A0A] px-3.5 py-2.5 font-mono text-[11px] text-[#E5E5E5]">
        <code>$ npm run registry && npm run check:colour</code>
      </pre>

      {status === 'pending' ? (
        <div className="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStatus('denied')}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--sunken)] py-2 text-[12px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
          >
            <X className="h-3.5 w-3.5" />
            Deny
          </button>
          <button
            type="button"
            onClick={() => setStatus('approved')}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--component-accent-fill)] py-2 text-[12px] font-semibold text-white ${FOCUS}`}
          >
            <Check className="h-3.5 w-3.5" />
            Approve
          </button>
        </div>
      ) : (
        <div className="mt-3.5 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3 py-2">
          <span className={`inline-flex items-center gap-1.5 text-[12px] font-semibold ${status === 'approved' ? 'text-[var(--component-accent)]' : 'text-[var(--text-primary)]'}`}>
            {status === 'approved' ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
            {status === 'approved' ? 'Command approved' : 'Command denied'}
          </span>
          <button
            type="button"
            onClick={() => setStatus('pending')}
            className={`flex items-center gap-1 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] ${FOCUS}`}
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
