import React, { useMemo, useState } from 'react';

const W = 380;
const H = 154;
const LAYERS = 5;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutActivityTerrain — layered SVG ridge-line terrain graph visualizing
 * weekly activity peaks with interactive ridge highlight and wave seed toggle.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutActivityTerrain({ className = '' }) {
  const [seed, setSeed] = useState(1);
  const [active, setActive] = useState(2);

  const ridges = useMemo(() => {
    return Array.from({ length: LAYERS }, (_, row) => {
      const baseY = 38 + row * 24;
      const pts = [];
      for (let i = 0; i <= 16; i++) {
        const x = (i / 16) * W;
        const bump =
          Math.exp(-Math.pow((i - (6 + ((seed + row) % 5))) / 2.6, 2)) * 28 +
          Math.sin(i * 0.8 + row * 1.3 + seed) * 6;
        pts.push([x, Math.max(10, baseY - bump)]);
      }
      const line = pts.map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
      const area = `${line} L ${W} ${H} L 0 ${H} Z`;
      const peak = Math.round(Math.max(...pts.map(([, y]) => baseY - y)) * 3.2);
      return { row, line, area, peak };
    });
  }, [seed]);

  return (
    <div className={`w-full max-w-[440px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Activity Terrain</p>
          <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            Week {active + 1} peak: {ridges[active].peak} reads
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSeed((s) => (s % 4) + 1)}
          className={`rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--component-accent)] ${FOCUS}`}
        >
          Shift #{seed}
        </button>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="h-[156px] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]" role="img" aria-label="Layered activity terrain chart">
        {ridges.map((r) => {
          const isAct = r.row === active;
          return (
            <g key={r.row} onMouseEnter={() => setActive(r.row)} onClick={() => setActive(r.row)} className="cursor-pointer">
              <path
                d={r.area}
                fill={isAct ? '#007AFF' : 'var(--surface)'}
                fillOpacity={isAct ? 0.22 : 0.92}
              />
              <path
                d={r.line}
                fill="none"
                stroke={isAct ? '#007AFF' : 'var(--border-strong)'}
                strokeWidth={isAct ? 2.2 : 1.3}
              />
            </g>
          );
        })}
      </svg>

      <div className="mt-3 flex justify-between gap-1">
        {ridges.map((r) => (
          <button
            key={r.row}
            type="button"
            onClick={() => setActive(r.row)}
            className={`flex-1 rounded-lg py-1 font-mono text-[10px] font-semibold transition-colors ${
              active === r.row ? 'bg-[var(--component-accent-fill)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
            } ${FOCUS}`}
          >
            W{r.row + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
