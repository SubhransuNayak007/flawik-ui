import React, { useEffect, useState } from 'react';
import { Play, Terminal } from 'lucide-react';

const LOGS = [
  '$ npm run registry',
  'Scanning src/components/docsRegistry.js...',
  'Found 1,041 registered components',
  'Writing registry manifests...',
  'Done: 1,041 written, 0 skipped',
];

export default function TerminalStreamPanel() {
  const [visible, setVisible] = useState(LOGS.length);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (visible >= LOGS.length) {
      setRunning(false);
      return;
    }
    const id = window.setTimeout(() => setVisible((v) => v + 1), 320);
    return () => window.clearTimeout(id);
  }, [running, visible]);

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--neutral-800,#262626)] bg-[var(--neutral-950,#0a0a0a)] text-white shadow-lg">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-white/80">
          <Terminal className="h-3.5 w-3.5 text-[var(--component-accent,#4da3ff)]" aria-hidden="true" />
          <span>Build output</span>
        </span>
        <button
          type="button"
          onClick={() => {
            setVisible(1);
            setRunning(true);
          }}
          className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[11px] font-semibold text-white outline-none hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#4da3ff)]"
        >
          <Play className="h-3 w-3" aria-hidden="true" />
          <span>{running ? 'Running' : 'Run'}</span>
        </button>
      </div>
      <div className="min-h-[132px] space-y-1 p-4 font-mono text-[12px]">
        {LOGS.slice(0, visible).map((line, i) => (
          <p
            key={`${i}-${line}`}
            className={i === 0 ? 'text-[var(--component-accent,#4da3ff)]' : 'text-white/80'}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
