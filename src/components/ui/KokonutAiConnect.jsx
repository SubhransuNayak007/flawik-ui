import React, { useState } from 'react';
import { BookOpen, Check, Link2, ShieldCheck } from 'lucide-react';

const DEFAULT_SCOPES = [
  { label: 'Read cat shelf catalog and availability', denied: false },
  { label: 'Reserve a quiet window bench', denied: false },
  { label: 'Modify archival bindings or loan limits', denied: true },
];

/**
 * KokonutAiConnect — agent permission consent card showing allowed and denied scopes.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiConnect({
  agent = 'Flawik Desk',
  app = 'CatArchive',
  reason = 'to check sunlit bench reservations',
  scopes = DEFAULT_SCOPES,
  onAllow,
  className = '',
}) {
  const [status, setStatus] = useState('pending');

  return (
    <div className={`w-full max-w-[350px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--sunken)] text-[var(--text-primary)]">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
        </span>
        <Link2 className="h-3.5 w-3.5 text-[var(--text-subtle)]" aria-hidden="true" />
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--component-accent-fill,#0071eb)] text-white">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-semibold text-[var(--text-primary)]">
            Connect {agent} to {app}
          </div>
          <div className="truncate text-[11px] text-[var(--text-secondary)]">{reason}</div>
        </div>
      </div>

      <ul className="mt-3 space-y-1.5 border-y border-[var(--border)] py-3 text-[12px]">
        {scopes.map((s) => (
          <li
            key={s.label}
            className={`flex items-center gap-2 ${
              s.denied ? 'text-[var(--text-subtle)] line-through' : 'text-[var(--text-primary)]'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                s.denied ? 'bg-[var(--border-strong)]' : 'bg-[var(--component-accent,#007aff)]'
              }`}
            />
            <span>{s.label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => setStatus('denied')}
          className="h-8 flex-1 cursor-pointer rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[12px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)]"
        >
          {status === 'denied' ? 'Declined' : 'Decline'}
        </button>
        <button
          type="button"
          onClick={() => {
            setStatus('allowed');
            onAllow?.();
          }}
          className="inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg bg-[var(--component-accent-fill,#0071eb)] text-[12px] font-semibold text-white"
        >
          {status === 'allowed' && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
          {status === 'allowed' ? 'Connected' : 'Allow'}
        </button>
      </div>
    </div>
  );
}
