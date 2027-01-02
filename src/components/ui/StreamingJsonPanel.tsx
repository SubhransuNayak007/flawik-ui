import React, { useEffect, useState } from 'react';
import { Braces, Play, RotateCcw } from 'lucide-react';

const LINES = [
  '{',
  '  "library": "Flawik",',
  '  "accent": "#007AFF",',
  '  "inspector": "Mochi",',
  '  "motion": "spring",',
  '  "status": "ready"',
  '}',
];

export default function StreamingJsonPanel() {
  const [count, setCount] = useState(LINES.length);
  const [streaming, setStreaming] = useState(false);

  useEffect(() => {
    if (!streaming) return;
    if (count >= LINES.length) {
      setStreaming(false);
      return;
    }
    const id = window.setTimeout(() => setCount((c) => c + 1), 260);
    return () => window.clearTimeout(id);
  }, [count, streaming]);

  const replay = () => {
    setCount(1);
    setStreaming(true);
  };

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--elevated)] px-4 py-2.5">
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[var(--text-primary)]">
          <Braces className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          <span>Structured output</span>
        </span>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {streaming ? <RotateCcw className="h-3 w-3 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
          <span>{streaming ? 'Streaming' : 'Replay'}</span>
        </button>
      </div>

      <pre className="p-4 font-mono text-[12px] leading-6 text-[var(--text-primary)]">
        {LINES.slice(0, count).map((line, i) => (
          <div key={`${i}-${line}`} className="flex gap-3">
            <span className="w-4 select-none text-right text-[var(--text-subtle)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {i + 1}
            </span>
            <code>{line}</code>
          </div>
        ))}
      </pre>
    </div>
  );
}
