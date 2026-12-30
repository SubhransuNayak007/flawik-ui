import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

const LINES = [
  '$ npx flawik add glass-date-reel',
  'Resolving WebGL2 optics engine...',
  'Writing src/components/liquid-glass/...',
  'Checks passed: monochrome & lint clean.',
];

/**
 * CultTerminalAnimation — sequential CLI output runner revealing lines
 * step by step with instant replay control.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultTerminalAnimation({ className = '' }) {
  const [shown, setShown] = useState(1);

  useEffect(() => {
    if (shown >= LINES.length) return undefined;
    const t = setTimeout(() => setShown((n) => n + 1), 650);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <div className={`w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] ${className}`}>
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2">
        <span className="text-[11.5px] font-semibold text-[var(--text-secondary)]">Terminal</span>
        <button
          type="button"
          onClick={() => setShown(1)}
          aria-label="Replay terminal animation"
          className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Replay
        </button>
      </div>
      <div className="space-y-1.5 p-4 font-mono text-[11.5px] leading-relaxed">
        {LINES.slice(0, shown).map((line, i) => (
          <p key={line} className={i === 0 ? 'font-semibold text-[var(--text-primary)]' : i === LINES.length - 1 ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)]'}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
