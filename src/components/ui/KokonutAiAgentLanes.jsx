import React, { useEffect, useState } from 'react';
import { Check, Pause, Play, RotateCcw } from 'lucide-react';

const INIT_LANES = [
  { id: 'r', name: 'Researcher', task: 'Audit upstream MIT files', progress: 100, speed: 6 },
  { id: 'b', name: 'Builder', task: 'Synthesize React widgets', progress: 64, speed: 8 },
  { id: 'v', name: 'Verifier', task: 'Run lint and monochrome gate', progress: 38, speed: 5 },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutAiAgentLanes — multi-agent parallel execution board displaying
 * synchronized progress lanes, pause/resume controls, and completion badges.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiAgentLanes({ className = '' }) {
  const [lanes, setLanes] = useState(INIT_LANES);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setLanes((prev) => {
        const next = prev.map((l) =>
          l.progress >= 100 ? l : { ...l, progress: Math.min(100, l.progress + l.speed) }
        );
        if (next.every((l) => l.progress >= 100)) setRunning(false);
        return next;
      });
    }, 240);
    return () => clearInterval(id);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setLanes(INIT_LANES.map((l, i) => ({ ...l, progress: i === 0 ? 15 : 0 })));
  };

  const allDone = lanes.every((l) => l.progress >= 100);

  return (
    <div className={`w-full max-w-[440px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Agent Lanes</p>
          <p className="text-[11px] text-[var(--text-secondary)]">Parallel workflow orchestration</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => (allDone ? reset() : setRunning((r) => !r))}
            className={`flex items-center gap-1 rounded-xl bg-[var(--component-accent-fill)] px-3 py-1.5 text-[11px] font-semibold text-white ${FOCUS}`}
          >
            {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {allDone ? 'Rerun' : running ? 'Pause' : 'Run'}
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset agent lanes"
            className={`flex h-7 w-7 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {lanes.map((lane) => {
          const done = lane.progress >= 100;
          return (
            <div key={lane.id} className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[12px] font-semibold text-[var(--text-primary)]">{lane.name}</p>
                  <p className="truncate text-[11px] text-[var(--text-secondary)]">{lane.task}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                    done ? 'bg-[var(--component-accent)]/14 text-[var(--component-accent)]' : 'bg-[var(--sunken)] text-[var(--text-primary)]'
                  }`}
                >
                  {done && <Check className="h-3 w-3" />}
                  {lane.progress}%
                </span>
              </div>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-[var(--sunken)]">
                <div
                  aria-hidden="true"
                  className="h-full w-full origin-left rounded-full bg-[var(--component-accent)] transition-transform duration-200"
                  style={{ transform: `scaleX(${lane.progress / 100})` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
