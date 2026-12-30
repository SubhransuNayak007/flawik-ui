import React, { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

/**
 * KokonutAiCodeRun — interactive sandbox snippet card executing a
 * preview check and streaming its result line below.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiCodeRun({ className = '' }) {
  const [output, setOutput] = useState('');

  const run = () => {
    setOutput('Running...\n✓ 59 Liquid Glass elements ready\n✓ Monochrome gate passed (0 violations)');
  };

  return (
    <div className={`w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2.5">
        <span className="font-mono text-[11.5px] font-semibold text-[var(--text-secondary)]">check-catalog.mjs</span>
        <div className="flex gap-1.5">
          {output && (
            <button
              type="button"
              onClick={() => setOutput('')}
              aria-label="Clear output"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={run}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3 text-[11px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <Play className="h-3 w-3" aria-hidden="true" />
            Run
          </button>
        </div>
      </div>
      <pre className="p-4 font-mono text-[11.5px] leading-relaxed text-[var(--text-primary)]">
        {`const cats = ['Miso', 'Biscuit'];\nconsole.log(cats.length, 'ready');`}
      </pre>
      {output && (
        <pre className="border-t border-[var(--border)] bg-[var(--sunken)] p-3.5 font-mono text-[11px] leading-relaxed text-[var(--component-accent,#007aff)]">
          {output}
        </pre>
      )}
    </div>
  );
}
