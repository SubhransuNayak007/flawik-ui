import React, { useState } from 'react';
import { Link2, Check } from 'lucide-react';

/**
 * FumaHeadingAnchor — interactive docs section heading copying deep anchor link.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaHeadingAnchor({ text = 'Design tokens' }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex items-center gap-2 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent)]"
    >
      <span>{text}</span>
      {copied ? (
        <Check className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />
      ) : (
        <Link2 className="h-4 w-4 text-[var(--text-subtle)] transition-colors group-hover:text-[var(--component-accent)]" aria-hidden="true" />
      )}
    </button>
  );
}
