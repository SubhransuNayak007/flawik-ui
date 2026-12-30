import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const TOTAL_SEC = 60;
const BAR_COUNT = 44;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

function fmt(sec) {
  const s = Math.max(0, Math.round(sec));
  return `0:${String(s).padStart(2, '0')}`;
}

/**
 * KokonutClipTrimmer — interactive media timeline trimmer with draggable
 * In/Out trim bounds, live playhead scrubbing, playback timer, and snap toggle.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutClipTrimmer({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [start, setStart] = useState(10);
  const [end, setEnd] = useState(46);
  const [playhead, setPlayhead] = useState(10);
  const [playing, setPlaying] = useState(false);
  const [snap, setSnap] = useState(true);
  const trackRef = useRef(null);
  const dragModeRef = useRef(null);

  const bars = useMemo(
    () => Array.from({ length: BAR_COUNT }, (_, i) => 24 + Math.round(Math.abs(Math.sin(i * 0.55) * 44 + Math.cos(i * 1.15) * 26))),
    []
  );

  useEffect(() => {
    if (!playing || reduceMotion) return undefined;
    const id = setInterval(() => {
      setPlayhead((p) => {
        if (p + 0.25 >= end) return start;
        return p + 0.25;
      });
    }, 100);
    return () => clearInterval(id);
  }, [playing, start, end, reduceMotion]);

  const pctToSec = (clientX) => {
    const el = trackRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const raw = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)) * TOTAL_SEC;
    return snap ? Math.round(raw / 2) * 2 : Math.round(raw * 2) / 2;
  };

  const onPointerMove = (e) => {
    const mode = dragModeRef.current;
    if (!mode) return;
    const sec = pctToSec(e.clientX);
    if (mode === 'start') {
      const next = Math.min(sec, end - 4);
      setStart(next);
      setPlayhead((p) => Math.max(next, p));
    } else if (mode === 'end') {
      const next = Math.max(sec, start + 4);
      setEnd(next);
      setPlayhead((p) => Math.min(next, p));
    } else if (mode === 'head') {
      setPlayhead(Math.max(start, Math.min(end, sec)));
    }
  };

  const startDrag = (mode) => (e) => {
    dragModeRef.current = mode;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const stopDrag = () => {
    dragModeRef.current = null;
  };

  const duration = Math.max(0, end - start);

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between gap-2 pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Clip Trimmer</p>
          <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            {fmt(start)} to {fmt(end)} ({fmt(duration)} selected)
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-pressed={snap}
            onClick={() => setSnap((v) => !v)}
            className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition-colors ${
              snap
                ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/10 text-[var(--component-accent)]'
                : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)]'
            } ${FOCUS}`}
          >
            Snap 2s
          </button>
          <button
            type="button"
            onClick={() => { setStart(10); setEnd(46); setPlayhead(10); setPlaying(false); }}
            aria-label="Reset trim bounds"
            className={`flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onPointerDown={startDrag('head')}
        className="relative flex h-[92px] cursor-pointer select-none items-center gap-[3px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] px-2"
        style={{ touchAction: 'none' }}
      >
        {bars.map((h, i) => {
          const sec = (i / (BAR_COUNT - 1)) * TOTAL_SEC;
          const inside = sec >= start && sec <= end;
          const passed = inside && sec <= playhead;
          return (
            <span
              key={i}
              aria-hidden="true"
              className={`flex-1 rounded-full transition-colors ${
                passed
                  ? 'bg-[var(--component-accent)]'
                  : inside
                  ? 'bg-[var(--text-primary)]/45'
                  : 'bg-[var(--border-strong)]/60'
              }`}
              style={{ height: `${h}%` }}
            />
          );
        })}

        {/* Active selection frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 border-y-2 border-[var(--component-accent)] bg-[var(--component-accent)]/8"
          style={{
            left: `${(start / TOTAL_SEC) * 100}%`,
            width: `${((end - start) / TOTAL_SEC) * 100}%`,
          }}
        />

        {/* In handle */}
        <button
          type="button"
          aria-label="Trim start handle"
          onPointerDown={(e) => { e.stopPropagation(); startDrag('start')(e); }}
          className={`absolute inset-y-0 z-20 flex w-3 -translate-x-1/2 cursor-ew-resize items-center justify-center rounded-l-md bg-[var(--component-accent-fill)] ${FOCUS}`}
          style={{ left: `${(start / TOTAL_SEC) * 100}%` }}
        >
          <span className="h-6 w-0.5 rounded-full bg-white" />
        </button>

        {/* Out handle */}
        <button
          type="button"
          aria-label="Trim end handle"
          onPointerDown={(e) => { e.stopPropagation(); startDrag('end')(e); }}
          className={`absolute inset-y-0 z-20 flex w-3 -translate-x-1/2 cursor-ew-resize items-center justify-center rounded-r-md bg-[var(--component-accent-fill)] ${FOCUS}`}
          style={{ left: `${(end / TOTAL_SEC) * 100}%` }}
        >
          <span className="h-6 w-0.5 rounded-full bg-white" />
        </button>

        {/* Playhead line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-[var(--text-primary)]"
          style={{ left: `${(playhead / TOTAL_SEC) * 100}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className={`flex items-center gap-1.5 rounded-xl bg-[var(--component-accent-fill)] px-3.5 py-2 text-[12px] font-semibold text-white transition-transform active:scale-95 ${FOCUS}`}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Pause' : 'Preview clip'}
        </button>
        <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
          <span>Head {fmt(playhead)}</span>
          <span>Total 1:00</span>
        </div>
      </div>
    </div>
  );
}
