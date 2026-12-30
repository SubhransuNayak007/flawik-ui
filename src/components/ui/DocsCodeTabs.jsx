import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const CMDS = {
  npm: 'npm run build',
  pnpm: 'pnpm build',
  bun: 'bun run build',
};

/**
 * DocsCodeTabs — documentation package-manager tab switcher with inline copy action.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function DocsCodeTabs() {
  const [tab, setTab] = useState('npm');
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(CMDS[tab]).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1.5">
        <div className="flex gap-1">
          {Object.keys(CMDS).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={tab === k}
              onClick={() => setTab(k)}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
                tab === k ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Copy command"
          onClick={copy}
          className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)]"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
      </div>
      <pre className="p-4 font-mono text-[13px] text-[var(--text-primary)]">{CMDS[tab]}</pre>
    </div>
  );
}
