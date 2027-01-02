import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ChevronDown, RotateCw } from 'lucide-react';

const DEMO_CHECKS = [
  { name: 'Folio spine index', detail: 'All 420 tags verified', ok: true },
  { name: 'Quiet zone sensor', detail: 'East window threshold exceeded', ok: false },
  { name: 'Cat water station', detail: 'Refill scheduled at 15:00', ok: true },
];

/**
 * KokonutInlineAlert — expandable pre-flight check alert with retry action.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutInlineAlert({
  checks: initialChecks = DEMO_CHECKS,
  target = 'shelf-2 · 4f2a91c',
  className = '',
}) {
  const [checks, setChecks] = useState(initialChecks);
  const [expanded, setExpanded] = useState(true);
  const [retrying, setRetrying] = useState(false);

  const failing = checks.filter((c) => !c.ok).length;

  const retry = () => {
    setRetrying(true);
    setTimeout(() => {
      setChecks((prev) => prev.map((c) => ({ ...c, ok: true, detail: 'Verified on retry' })));
      setRetrying(false);
    }, 650);
  };

  return (
    <div className={`w-full max-w-[360px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-3.5 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {failing > 0 ? (
            <AlertCircle className="h-4 w-4 shrink-0 text-[var(--text-primary)]" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          )}
          <div className="min-w-0">
            <div className="truncate text-[12px] font-semibold text-[var(--text-primary)]">
              {failing > 0 ? `${failing} check needs attention` : 'All checks passing'}
            </div>
            <div className="text-[11px] text-[var(--text-subtle)]">{target}</div>
          </div>
          <ChevronDown className={`ml-auto h-3.5 w-3.5 text-[var(--text-subtle)] transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>

        {failing > 0 && (
          <button
            type="button"
            onClick={retry}
            disabled={retrying}
            className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-[var(--accent)] px-2.5 text-[11px] font-semibold text-[var(--accent-contrast)] disabled:opacity-50"
          >
            <RotateCw className={`h-3 w-3 ${retrying ? 'animate-spin' : ''}`} aria-hidden="true" />
            Retry
          </button>
        )}
      </div>

      {expanded && (
        <ul className="mt-3 space-y-2 border-t border-[var(--border)] pt-2.5">
          {checks.map((c) => (
            <li key={c.name} className="flex items-start gap-2 text-[12px]">
              {c.ok ? (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-primary)]" aria-hidden="true" />
              )}
              <div>
                <div className="font-semibold text-[var(--text-primary)]">{c.name}</div>
                {c.detail && <div className="text-[11px] text-[var(--text-secondary)]">{c.detail}</div>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
