import React, { useEffect, useState } from 'react';
import { AlarmClock, Check } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

const fmtTime = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

/**
 * GlassSlideToConfirmMirror — alarm lock layout pairing a live clock,
 * Snooze pill, and bare mirror-rimmed slide-to-stop track reflecting the accent above.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassSlideToConfirmMirror({ className = '' }) {
  const [time, setTime] = useState(fmtTime);
  const [val, setVal] = useState(0);
  const [snoozed, setSnoozed] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setTime(fmtTime()), 1000);
    return () => clearInterval(id);
  }, []);

  const stopped = val >= 95;

  return (
    <div className={`flex w-full max-w-[460px] flex-col items-center justify-between gap-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl sm:flex-row ${className}`}>
      <div className="flex flex-col items-center sm:items-start">
        <p className="flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-secondary)]">
          <AlarmClock className="h-4 w-4 text-[var(--component-accent,#007aff)]" />
          <span>{snoozed ? 'Snoozed 9 min' : stopped ? 'Alarm stopped' : 'Sunbeam alarm'}</span>
        </p>
        <p className="mt-1 font-mono text-[50px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[var(--text-primary)]">
          {time}
        </p>
      </div>

      <div className="flex w-full max-w-[230px] flex-col gap-3">
        <button
          type="button"
          onClick={() => { setSnoozed(true); setVal(0); }}
          className={`h-16 w-full cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] text-[17px] font-semibold text-white shadow-lg transition-transform active:scale-95 ${FOCUS}`}
        >
          Snooze
        </button>

        <div className="relative flex h-12 items-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--elevated)]/85 p-1 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]">
          <span className="pointer-events-none absolute inset-x-0 text-center text-[12px] font-semibold text-[var(--text-secondary)]">
            {stopped ? 'Stopped' : 'Slide to stop'}
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={stopped ? 100 : val}
            aria-label="Slide to stop alarm"
            onChange={(e) => {
              const n = Number(e.target.value);
              setSnoozed(false);
              setVal(n >= 95 ? 100 : n);
            }}
            className={`relative z-10 h-full w-full cursor-pointer opacity-0 ${FOCUS}`}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--component-accent,#007aff)]/65 bg-[var(--surface)]/90 text-[var(--text-primary)] shadow-[0_-4px_12px_-4px_rgba(0,122,255,0.55),inset_0_1px_0_rgba(255,255,255,0.7)] transition-transform"
            style={{ transform: `translateX(${((stopped ? 100 : val) / 100) * 180}px)` }}
          >
            {stopped ? <Check className="h-4 w-4 text-[var(--component-accent,#007aff)]" /> : <span className="h-3.5 w-3.5 rounded-[4px] bg-current" />}
          </span>
        </div>
      </div>
    </div>
  );
}
