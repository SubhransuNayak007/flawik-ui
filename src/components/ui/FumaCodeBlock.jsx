import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

/**
 * FumaCodeBlock — docs code card with filename header and clipboard copy button.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaCodeBlock() {
  const [copied, setCopied] = useState(false);
  const code = `import { GlassButton } from '@/components/ui/GlassButton';\n\nexport default () => <GlassButton>Save</GlassButton>;`;

  const copy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="w-full max-w-[370px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--sunken)] px-3.5 py-2">
        <span className="font-mono text-[11px] font-semibold text-[var(--text-secondary)]">demo.jsx</span>
        <button type="button" aria-label="Copy code" onClick={copy} className="text-[var(--text-secondary)] hover:text-[var(--component-accent)]">
          {copied ? <Check className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">{code}</pre>
    </div>
  );
}
