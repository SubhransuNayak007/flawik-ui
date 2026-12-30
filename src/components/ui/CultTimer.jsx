import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

const PRESETS = [
  { label: '5m', sec: 300 },
  { label: '15m', sec: 900 },
  { label: '25m', sec: 1500 },
];

const R = 52;
const C = 2 * Math.PI * R;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultTimer — circular SVG focus/nap countdown timer with presets,
 * Start/Pause, Reset, and live progress ring.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultTimer({ className = '' }) {
  const [total, setTotal] = useState(900);
  const [left, setLeft] = useState(900);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || left <= 0) return undefined;
    const id = setInterval(() => {
      setLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, left]);

  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(left % 60).padStart(2, '0');
  const offset = C * (1 - left / total);

  return (
    <div className={`w-full max-w-[320px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="relative mx-auto flex h-[132px] w-[132px] items-center justify-center">
        <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="64" cy="64" r={R} fill="none" stroke="var(--sunken)" strokeWidth="8" />
          <circle
            cx="64"
            cy="64"
            r={R}
            fill="none"
            stroke="#007AFF"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={offset}
          />
        </svg>
        <span className="pointer-events-none absolute font-mono text-[24px] font-semibold tabular-nums text-[var(--text-primary)]">
          {mm}:{ss}
        </span>
      </div>

      <div className="mt-4 flex justify-center gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setRunning(false); setTotal(p.sec); setLeft(p.sec); }}
            className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
              total === p.sec ? 'bg-[var(--component-accent)]/12 text-[var(--component-accent)]' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
            } ${FOCUS}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className={`flex items-center gap-1.5 rounded-full bg-[var(--component-accent-fill)] px-5 py-2 text-[12px] font-semibold text-white ${FOCUS}`}
        >
          {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={() => { setRunning(false); setLeft(total); }}
          aria-label="Reset timer"
          className={`flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
