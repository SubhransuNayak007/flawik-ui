import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DATASETS = {
  '7D': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [48, 62, 55, 84, 72, 94, 88],
    delta: '+18.4%',
  },
  '30D': {
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'],
    values: [320, 410, 390, 520, 485, 610, 648],
    delta: '+24.1%',
  },
  '90D': {
    labels: ['Oct', 'Mid', 'Nov', 'Late', 'Dec', 'Mid', 'Now'],
    values: [920, 1140, 1080, 1390, 1510, 1680, 1890],
    delta: '+41.2%',
  },
};

function smoothPath(points) {
  if (points.length < 2) return '';
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
  }
  return d;
}

/**
 * InteractiveChartStudio — hover-inspectable multi-range SVG analytics chart with
 * Area/Bar switcher, live crosshair readout, and smooth Framer Motion transitions.
 */
export default function InteractiveChartStudio({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [range, setRange] = useState('7D');
  const [mode, setMode] = useState('area');
  const [hoverIdx, setHoverIdx] = useState(null);

  const data = DATASETS[range];
  const W = 380;
  const H = 148;
  const PAD = 18;
  const maxVal = Math.max(...data.values) * 1.12;
  const minVal = Math.min(...data.values) * 0.72;
  const total = data.values.reduce((a, b) => a + b, 0);

  const points = useMemo(
    () =>
      data.values.map((v, i) => {
        const x = PAD + (i / (data.values.length - 1)) * (W - PAD * 2);
        const y = H - PAD - ((v - minVal) / (maxVal - minVal)) * (H - PAD * 2);
        return [x, y];
      }),
    [data.values, maxVal, minVal]
  );

  const linePath = smoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1][0]} ${H - PAD} L ${points[0][0]} ${H - PAD} Z`;
  const activeIdx = hoverIdx !== null ? hoverIdx : data.values.length - 1;
  const activeVal = data.values[activeIdx];
  const activeLabel = data.labels[activeIdx];
  const [hx, hy] = points[activeIdx];

  return (
    <div className={`w-full max-w-[440px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[12px] font-semibold text-[var(--text-secondary)]">Sunlit nap minutes</p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="text-[30px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[var(--text-primary)]">
              {(hoverIdx !== null ? activeVal : total).toLocaleString()}
            </span>
            <span className="rounded-full bg-[var(--component-accent)]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--component-accent)]">
              {hoverIdx !== null ? activeLabel : data.delta}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <div className="flex gap-1 rounded-xl bg-[var(--sunken)] p-0.5">
            {Object.keys(DATASETS).map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={range === r}
                onClick={() => { setRange(r); setHoverIdx(null); }}
                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                  range === r ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            {['area', 'bar'].map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className={`rounded-md px-2 py-0.5 text-[10px] font-semibold capitalize ${
                  mode === m ? 'bg-[var(--component-accent-fill)] text-white' : 'text-[var(--text-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mt-4" onMouseLeave={() => setHoverIdx(null)}>
        {mode === 'area' ? (
          <svg viewBox={`0 0 ${W} ${H}`} className="h-[156px] w-full overflow-visible" role="img" aria-label="Interactive nap chart">
            <defs>
              <linearGradient id="chartStudioGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#007AFF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#007AFF" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {[0.25, 0.5, 0.75].map((pct) => (
              <line
                key={pct}
                x1={PAD}
                x2={W - PAD}
                y1={PAD + pct * (H - PAD * 2)}
                y2={PAD + pct * (H - PAD * 2)}
                stroke="var(--border)"
                strokeDasharray="3 4"
              />
            ))}

            <motion.path
              d={areaPath}
              initial={{ d: areaPath }}
              fill="url(#chartStudioGrad)"
              animate={{ d: areaPath }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 200, damping: 26 }}
            />
            <motion.path
              d={linePath}
              initial={{ d: linePath }}
              fill="none"
              stroke="#007AFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              animate={{ d: linePath }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 200, damping: 26 }}
            />
            <line x1={hx} x2={hx} y1={PAD} y2={H - PAD} stroke="var(--component-accent)" strokeOpacity="0.35" strokeDasharray="3 3" />
            <circle cx={hx} cy={hy} r="5.5" fill="var(--surface)" stroke="#007AFF" strokeWidth="2.5" />

            {points.map(([x], i) => (
              <rect
                key={i}
                x={x - (W - PAD * 2) / (points.length * 2)}
                y={0}
                width={(W - PAD * 2) / points.length}
                height={H}
                fill="transparent"
                onMouseEnter={() => setHoverIdx(i)}
              />
            ))}
          </svg>
        ) : (
          <div className="relative flex h-[156px] items-end justify-between gap-2.5 border-b border-[var(--border)] px-3 pt-4" role="img" aria-label="Interactive nap bar chart">
            {[0.25, 0.5, 0.75].map((pct) => (
              <div
                key={pct}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 border-t border-dashed border-[var(--border)]"
                style={{ bottom: `${pct * 100}%` }}
              />
            ))}
            {data.values.map((v, i) => {
              const ratio = Math.max(0.08, (v - minVal) / (maxVal - minVal));
              const isAct = i === activeIdx;
              return (
                <button
                  key={`${data.labels[i]}-${i}`}
                  type="button"
                  aria-label={`${data.labels[i]}: ${v}`}
                  onMouseEnter={() => setHoverIdx(i)}
                  onFocus={() => setHoverIdx(i)}
                  className="relative z-10 flex h-full flex-1 items-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]"
                >
                  <motion.span
                    initial={{ scaleY: ratio }}
                    animate={{ scaleY: ratio }}
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 26 }}
                    className={`block h-full w-full origin-bottom rounded-t-lg transition-colors ${
                      isAct ? 'bg-[var(--component-accent)]' : 'bg-[var(--border-strong)]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
        <div className="mt-1 flex justify-between px-3 font-mono text-[10px] text-[var(--text-subtle)]">
          {data.labels.map((lbl, i) => (
            <span key={`${lbl}-${i}`} className={i === activeIdx ? 'font-semibold text-[var(--component-accent)]' : ''}>
              {lbl}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
