import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DAYS_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAYS_SPRINT = ['D1', 'D3', 'D5', 'D7', 'D9', 'D11', 'D13'];

const INITIAL_TRACKS = [
  { id: 't1', label: 'Canvas orb pass', owner: 'Miso', start: 0, span: 3, accent: true },
  { id: 't2', label: 'Monochrome audit', owner: 'Clover', start: 2, span: 3, accent: false },
  { id: 't3', label: 'Icon SVG verify', owner: 'Juniper', start: 1, span: 2, accent: false },
  { id: 't4', label: 'Motion polish', owner: 'Nori', start: 3, span: 3, accent: true },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * InteractiveTimelineGantt — horizontal sprint schedule with GPU-transformed
 * bar nudging, active day scrubber line, and Week/Sprint view switch.
 */
export default function InteractiveTimelineGantt({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [tracks, setTracks] = useState(INITIAL_TRACKS);
  const [zoom, setZoom] = useState('week');
  const [cursorDay, setCursorDay] = useState(2);
  const [activeId, setActiveId] = useState('t1');

  const days = zoom === 'week' ? DAYS_WEEK : DAYS_SPRINT;
  const maxCols = 7;

  const shiftTrack = (id, delta) => {
    setTracks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextStart = Math.max(0, Math.min(maxCols - t.span, t.start + delta));
        return { ...t, start: nextStart };
      })
    );
  };

  const active = tracks.find((t) => t.id === activeId) || tracks[0];

  return (
    <div className={`w-full max-w-[520px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Release timeline</p>
          <p className="text-[11px] text-[var(--text-secondary)]">Select any bar and nudge its schedule window</p>
        </div>
        <div className="flex rounded-xl bg-[var(--sunken)] p-0.5">
          {['week', 'sprint'].map((z) => (
            <button
              key={z}
              type="button"
              aria-pressed={zoom === z}
              onClick={() => setZoom(z)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors ${
                zoom === z ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {z}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3">
        <div className="mb-2 grid grid-cols-[120px_minmax(0,1fr)] items-center gap-2">
          <span className="text-[11px] font-semibold text-[var(--text-subtle)]">Track</span>
          <div className="grid grid-cols-7 text-center font-mono text-[10px] text-[var(--text-subtle)]">
            {days.map((d, i) => (
              <button
                key={d}
                type="button"
                onClick={() => setCursorDay(i)}
                className={`rounded py-0.5 transition-colors ${
                  cursorDay === i ? 'font-semibold text-[var(--component-accent)]' : 'hover:text-[var(--text-primary)]'
                } ${FOCUS}`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          {tracks.map((track) => {
            const isSel = track.id === activeId;
            const translatePct = (track.start / track.span) * 100;
            const widthPct = (track.span / maxCols) * 100;
            return (
              <div key={track.id} className="grid grid-cols-[120px_minmax(0,1fr)] items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveId(track.id)}
                  className={`truncate text-left text-[12px] transition-colors ${
                    isSel ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  } ${FOCUS}`}
                >
                  {track.label}
                </button>
                <div className="relative h-8 rounded-lg bg-[var(--sunken)]/70">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-full"
                    style={{ transform: `translateX(${((cursorDay + 0.5) / maxCols) * 100}%)` }}
                  >
                    <span className="block h-full w-px bg-[var(--component-accent)]/60" />
                  </div>
                  <motion.button
                    type="button"
                    aria-label={`${track.label}, ${days[track.start]} to ${days[Math.min(6, track.start + track.span - 1)]}`}
                    onClick={() => setActiveId(track.id)}
                    animate={{ x: `${translatePct}%` }}
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 28 }}
                    style={{ width: `${widthPct}%` }}
                    className={`absolute inset-y-1 flex items-center justify-between rounded-lg px-2 text-[10px] font-semibold transition-colors ${
                      track.accent
                        ? 'bg-[var(--component-accent-fill)] text-white'
                        : 'border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
                    } ${isSel ? 'ring-2 ring-[var(--component-accent)] ring-offset-1 ring-offset-[var(--elevated)]' : ''} ${FOCUS}`}
                  >
                    <span className="truncate">{track.owner}</span>
                  </motion.button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2">
        <div className="text-[11px] text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">{active.label}</span>
          {' '}({days[active.start]} to {days[Math.min(6, active.start + active.span - 1)]})
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={active.start <= 0}
            onClick={() => shiftTrack(active.id, -1)}
            aria-label="Shift earlier"
            className={`flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] disabled:opacity-40 ${FOCUS}`}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={active.start + active.span >= maxCols}
            onClick={() => shiftTrack(active.id, 1)}
            aria-label="Shift later"
            className={`flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] disabled:opacity-40 ${FOCUS}`}
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
