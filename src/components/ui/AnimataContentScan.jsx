import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Scan } from 'lucide-react';

const LINES = [
  { id: 1, text: 'Surface: pure grey neutral-0 to neutral-1000', tag: 'color' },
  { id: 2, text: 'Accent: #007AFF light, #4DA3FF dark', tag: 'accent' },
  { id: 3, text: 'Focus: instant visible ring on every control', tag: 'focus' },
  { id: 4, text: 'Motion: GPU transform and opacity only', tag: 'motion' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataContentScan — document inspection card sweeping a blue optical scan
 * beam across rules and flagging matched design tokens.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataContentScan({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(true);

  const run = () => {
    setDone(false);
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setDone(true);
    }, reduceMotion ? 100 : 1200);
  };

  return (
    <div className={`w-full max-w-[420px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Content Scanner</p>
          <p className="text-[11px] tabular-nums text-[var(--text-secondary)]">
            {scanning ? 'Inspecting tokens...' : done ? `${LINES.length} tokens verified` : 'Ready'}
          </p>
        </div>
        <button
          type="button"
          disabled={scanning}
          onClick={run}
          className={`flex items-center gap-1.5 rounded-xl bg-[var(--component-accent-fill)] px-3 py-1.5 text-[11px] font-semibold text-white disabled:opacity-60 ${FOCUS}`}
        >
          <Scan className="h-3.5 w-3.5" />
          Rescan
        </button>
      </div>

      <div className="relative space-y-2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3">
        {LINES.map((l) => (
          <div
            key={l.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
          >
            <span className="truncate text-[12px] text-[var(--text-primary)]">{l.text}</span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--component-accent)]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--component-accent)]">
              {done && <Check className="h-2.5 w-2.5" />}
              {l.tag}
            </span>
          </div>
        ))}

        {scanning && !reduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ y: -120 }}
            animate={{ y: 120 }}
            transition={{ duration: 0.65, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 top-1/2 h-1 bg-[#007AFF] shadow-[0_0_16px_#007AFF]"
          />
        )}
      </div>
    </div>
  );
}
