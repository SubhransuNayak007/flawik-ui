import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PhoneFrame from './PhoneFrame';

const DAYS = [
  { d: 'M', n: 12, mins: 34 },
  { d: 'T', n: 13, mins: 52 },
  { d: 'W', n: 14, mins: 28 },
  { d: 'T', n: 15, mins: 74 },
  { d: 'F', n: 16, mins: 46 },
  { d: 'S', n: 17, mins: 68 },
  { d: 'S', n: 18, mins: 85 },
];

/**
 * Interactive calendar strip + metric bar chart twin.
 * Models `kizitonwose/Calendar`, Vico (Compose), and FL Chart (Flutter)
 * with synchronized selection state.
 */
export default function CalendarMetricTwin({ platform = 'ios', dark = false }) {
  const [selectedIdx, setSelectedIdx] = useState(3);
  const selected = DAYS[selectedIdx];
  const maxMins = Math.max(...DAYS.map((x) => x.mins));
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark} title="Reading Log">
      <div className="flex h-full flex-col gap-3 px-3.5 pb-4 pt-1">
        {/* Selectable week calendar strip */}
        <div className={`grid grid-cols-7 gap-1 border border-[var(--m-border)] bg-[var(--m-surface)] p-1.5 ${isIos ? 'rounded-2xl' : 'rounded-xl'}`}>
          {DAYS.map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.n}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`relative flex flex-col items-center gap-0.5 py-1.5 text-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                  isIos ? 'rounded-xl' : 'rounded-lg'
                }`}
                style={{
                  color: active ? '#FFFFFF' : 'var(--m-text)',
                }}
              >
                {active ? (
                  <motion.span
                    layoutId={`cal-day-${platform}`}
                    transition={{ type: 'spring', stiffness: 520, damping: 36 }}
                    className={`absolute inset-0 ${isIos ? 'rounded-xl' : 'rounded-lg'}`}
                    style={{ backgroundColor: 'var(--m-accent-fill)' }}
                  />
                ) : null}
                <span className={`relative z-10 text-[9.5px] ${active ? 'opacity-85' : 'text-[var(--m-muted)]'}`}>
                  {item.d}
                </span>
                <span className="relative z-10 text-[11.5px] font-semibold tabular-nums">
                  {item.n}
                </span>
              </button>
            );
          })}
        </div>

        {/* Summary metric */}
        <div className={`border border-[var(--m-border)] bg-[var(--m-surface)] p-3.5 ${isIos ? 'rounded-2xl' : 'rounded-xl'}`}>
          <p className="text-[11px] text-[var(--m-muted)]">Day {selected.n} total</p>
          <p className="mt-0.5 text-[28px] font-semibold leading-none tabular-nums">
            {selected.mins} <span className="text-[13px] font-normal text-[var(--m-muted)]">min</span>
          </p>

          {/* Bar chart synced to selected day */}
          <div className="mt-4 flex h-[116px] items-end justify-between gap-2">
            {DAYS.map((item, idx) => {
              const pct = Math.max(12, Math.round((item.mins / maxMins) * 100));
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.n}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`Select day ${item.n}, ${item.mins} minutes`}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1 focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                >
                  <motion.span
                    animate={{ scaleY: pct / 100 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className={`h-full w-full origin-bottom transition-colors duration-200 ${isIos ? 'rounded-t-md' : 'rounded-t-lg'}`}
                    style={{
                      backgroundColor: active ? 'var(--m-accent-fill)' : dark ? '#262626' : '#E5E5E5',
                    }}
                  />
                  <span className="text-[9.5px] tabular-nums text-[var(--m-muted)]">{item.d}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
