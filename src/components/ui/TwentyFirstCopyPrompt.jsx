import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

/**
 * TwentyFirstCopyPrompt — compact AI prompt card copying clean build instructions.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstCopyPrompt() {
  const [copied, setCopied] = useState(false);
  const prompt = 'Build a monochrome pill toggle in React using SF Pro and #007AFF focus rings.';
  const copy = () => {
    navigator.clipboard?.writeText(prompt).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div className="w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <p className="text-[12px] font-semibold text-[var(--text-primary)]">AI build prompt</p>
      <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">{prompt}</p>
      <button type="button" onClick={copy} className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[var(--component-accent-fill)] px-3.5 py-1.5 text-[12px] font-semibold text-white">
        {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
        {copied ? 'Copied prompt' : 'Copy prompt'}
      </button>
    </div>
  );
}
