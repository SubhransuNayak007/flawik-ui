import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_EVENTS = [
  { id: '1', time: '09:00', title: 'Morning stretch', detail: 'Sunbeam reaches the hallway rug.' },
  { id: '2', time: '12:30', title: 'Lunch inspection', detail: 'Salmon bowl audited and approved.' },
  { id: '3', time: '16:15', title: 'Keyboard supervision', detail: 'Two helpful typos committed.' },
  { id: '4', time: '21:00', title: 'Evening zoomies', detail: 'Peak hallway velocity achieved.' },
];

/**
 * Interactive milestone timeline with animated progress rail and focus selection.
 */
export default function TimelineReveal({ events = DEFAULT_EVENTS, activeIndex = 1, onSelect }) {
  const progress = events.length > 1 ? activeIndex / (events.length - 1) : 1;
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative w-full max-w-[420px] rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
      <div className="relative pl-7">
        <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-[2px] rounded-full bg-[var(--border)]" />
        <motion.span
          aria-hidden="true"
          className="absolute left-[7px] top-3 w-[2px] origin-top rounded-full bg-[var(--component-accent,#007aff)]"
          style={{ bottom: 12 }}
          animate={{ scaleY: progress }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 30 }}
        />

        <div className="space-y-3.5">
          {events.map((ev, i) => {
            const reached = i <= activeIndex;
            const current = i === activeIndex;
            return (
              <button
                key={ev.id}
                type="button"
                aria-current={current ? 'step' : undefined}
                onClick={() => onSelect?.(i)}
                className="relative block w-full cursor-pointer rounded-xl px-2 py-1 text-left transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 top-2.5 h-3.5 w-3.5 rounded-full border-2 transition-colors ${
                    current
                      ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent,#007aff)]'
                      : reached
                        ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)]'
                        : 'border-[var(--border-strong)] bg-[var(--surface)]'
                  }`}
                />
                <div className="flex items-baseline justify-between gap-2">
                  <span className={`text-[13.5px] ${current ? 'font-semibold text-[var(--text-primary)]' : 'font-medium text-[var(--text-secondary)]'}`}>
                    {ev.title}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">
                    {ev.time}
                  </span>
                </div>
                <p className="mt-0.5 text-[12px] text-[var(--text-subtle)]">{ev.detail}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
