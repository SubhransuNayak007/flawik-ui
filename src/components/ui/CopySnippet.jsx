import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

/**
 * CopySnippet — clean inline command pill copying text to clipboard with check feedback.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function CopySnippet({ command = 'npm run check:colour' }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(command).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="flex w-full max-w-[330px] items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 shadow-xs">
      <code className="truncate font-mono text-[13px] text-[var(--text-primary)]">{command}</code>
      <button
        type="button"
        aria-label={copied ? 'Copied' : 'Copy command'}
        onClick={copy}
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--sunken)] text-[var(--text-primary)] hover:bg-[var(--component-accent)]/12 hover:text-[var(--component-accent)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
      </button>
    </div>
  );
}
