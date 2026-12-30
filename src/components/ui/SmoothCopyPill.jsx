import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

/**
 * SmoothCopyPill — compact clickable pill button copying a token string cleanly.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothCopyPill({ token = '--component-accent' }) {
  const [copied, setCopied] = useState(false);

  const handle = () => {
    navigator.clipboard?.writeText(token).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <button
      type="button"
      onClick={handle}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-[13px] font-semibold text-[var(--text-primary)] shadow-xs transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
    >
      <span>{copied ? 'Copied!' : token}</span>
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
      )}
    </button>
  );
}
