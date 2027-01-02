import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface DiffLine {
  type: 'ctx' | 'del' | 'add';
  oldNo?: number;
  newNo?: number;
  text: string;
}

const SAMPLE_DIFF: DiffLine[] = [
  { type: 'ctx', oldNo: 1, newNo: 1, text: 'export function catLabel(name: string) {' },
  { type: 'del', oldNo: 2, text: "  return name.toUpperCase() + '!';" },
  { type: 'add', newNo: 2, text: '  return name.trim();' },
  { type: 'ctx', oldNo: 3, newNo: 3, text: '}' },
  { type: 'ctx', oldNo: 4, newNo: 4, text: '' },
  { type: 'del', oldNo: 5, text: 'const accent = "inherit";' },
  { type: 'add', newNo: 5, text: 'const accent = "var(--component-accent, #007aff)";' },
];

export default function DiffPatchViewer() {
  const [hideContext, setHideContext] = useState(false);
  const [copied, setCopied] = useState(false);

  const lines = hideContext ? SAMPLE_DIFF.filter((l) => l.type !== 'ctx') : SAMPLE_DIFF;

  const copyPatch = async () => {
    const raw = SAMPLE_DIFF.map((l) => `${l.type === 'add' ? '+' : l.type === 'del' ? '-' : ' '} ${l.text}`).join('\n');
    try {
      await navigator.clipboard.writeText(raw);
    } catch {
      // Clipboard may be restricted in headless contexts.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--elevated)] px-4 py-2.5">
        <span className="font-mono text-[12px] font-semibold text-[var(--text-primary)]">
          src/components/ui/catLabel.ts
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHideContext((v) => !v)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)] outline-none hover:text-[var(--text-primary)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            {hideContext ? 'Show unchanged' : 'Changes only'}
          </button>
          <button
            type="button"
            onClick={copyPatch}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            {copied ? <Check className="h-3 w-3 text-[var(--component-accent,#007aff)]" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto font-mono text-[12px] leading-6">
        {lines.map((line, i) => (
          <div
            key={`${i}-${line.text}`}
            className={`grid grid-cols-[2.25rem_2.25rem_1.5rem_1fr] px-2 ${
              line.type === 'add'
                ? 'bg-[var(--component-accent,#007aff)]/10 text-[var(--text-primary)]'
                : line.type === 'del'
                  ? 'bg-[var(--sunken)] text-[var(--text-subtle)] line-through'
                  : 'text-[var(--text-secondary)]'
            }`}
          >
            <span className="select-none pr-2 text-right text-[var(--text-subtle)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {line.oldNo ?? ''}
            </span>
            <span className="select-none pr-2 text-right text-[var(--text-subtle)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {line.newNo ?? ''}
            </span>
            <span className={`select-none font-semibold ${line.type === 'add' ? 'text-[var(--component-accent,#007aff)]' : ''}`}>
              {line.type === 'add' ? '+' : line.type === 'del' ? '-' : ''}
            </span>
            <code className="whitespace-pre pr-4">{line.text || ' '}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
