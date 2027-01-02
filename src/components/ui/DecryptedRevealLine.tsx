import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export interface DecryptedRevealLineProps {
  text?: string;
  direction?: 'left' | 'right' | 'center';
  speedMs?: number;
  className?: string;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#/%*+';

export default function DecryptedRevealLine({
  text = 'Pure monochrome components built to last',
  direction = 'center',
  speedMs = 28,
  className = '',
}: DecryptedRevealLineProps) {
  const [display, setDisplay] = useState(text);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<'left' | 'right' | 'center'>(direction);
  const timerRef = useRef<number | null>(null);

  const runDecode = useCallback(
    (dir: 'left' | 'right' | 'center') => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setDisplay(text);
        return;
      }
      if (timerRef.current) window.clearInterval(timerRef.current);

      const chars = Array.from(text);
      const len = chars.length;
      let step = 0;
      setRunning(true);

      const thresholdFor = (i: number) => {
        if (dir === 'left') return i;
        if (dir === 'right') return len - 1 - i;
        return Math.abs(i - (len - 1) * 0.5);
      };

      const maxStep = Math.ceil(dir === 'center' ? len * 0.5 : len) + 4;

      timerRef.current = window.setInterval(() => {
        step += 1;
        const out = chars.map((ch, i) => {
          if (ch === ' ') return ' ';
          if (step > thresholdFor(i) + 2) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        });
        setDisplay(out.join(''));

        if (step >= maxStep) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setDisplay(text);
          setRunning(false);
        }
      }, speedMs);
    },
    [speedMs, text]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className={`flex w-full max-w-xl flex-col items-center gap-4 ${className}`}>
      <button
        type="button"
        onMouseEnter={() => runDecode(mode)}
        onClick={() => runDecode(mode)}
        className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-6 text-center text-[clamp(1.1rem,2.4vw,1.45rem)] font-semibold tracking-[-0.02em] text-[var(--text-primary)] outline-none transition-colors hover:border-[var(--border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        style={{ fontVariantNumeric: 'tabular-nums' }}
      >
        <span aria-live="polite">{display}</span>
      </button>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {(['left', 'center', 'right'] as const).map((dir) => {
          const active = mode === dir;
          return (
            <button
              key={dir}
              type="button"
              onClick={() => {
                setMode(dir);
                runDecode(dir);
              }}
              className={`rounded-full px-3 py-1 text-[12px] font-semibold capitalize outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                active
                  ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {dir}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => runDecode(mode)}
          disabled={running}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[12px] font-semibold text-[var(--text-primary)] outline-none transition-colors hover:bg-[var(--sunken)] disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Replay</span>
        </button>
      </div>
    </div>
  );
}
