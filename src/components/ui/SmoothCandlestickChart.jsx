import React, { useState } from 'react';

const SERIES = {
  '1W': [
    { d: 'Mon', o: 52, h: 68, l: 46, c: 63 },
    { d: 'Tue', o: 63, h: 71, l: 55, c: 58 },
    { d: 'Wed', o: 58, h: 76, l: 54, c: 73 },
    { d: 'Thu', o: 73, h: 84, l: 67, c: 79 },
    { d: 'Fri', o: 79, h: 88, l: 69, c: 71 },
    { d: 'Sat', o: 71, h: 92, l: 68, c: 88 },
    { d: 'Sun', o: 88, h: 96, l: 81, c: 91 },
  ],
  '1M': [
    { d: 'W1', o: 38, h: 58, l: 34, c: 54 },
    { d: 'W2', o: 54, h: 69, l: 48, c: 61 },
    { d: 'W3', o: 61, h: 66, l: 49, c: 52 },
    { d: 'W4', o: 52, h: 79, l: 50, c: 76 },
    { d: 'W5', o: 76, h: 85, l: 70, c: 82 },
    { d: 'W6', o: 82, h: 90, l: 74, c: 77 },
    { d: 'W7', o: 77, h: 95, l: 75, c: 93 },
  ],
};

const W = 380;
const H = 152;
const PAD = 16;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothCandlestickChart — interactive OHLC range chart tracking daily sunlit
 * nap scores with live Open/High/Low/Close readout and hover highlight.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothCandlestickChart({ className = '' }) {
  const [range, setRange] = useState('1W');
  const [hoverIdx, setHoverIdx] = useState(null);

  const data = SERIES[range];
  const minV = 28;
  const maxV = 100;
  const yOf = (v) => H - PAD - ((v - minV) / (maxV - minV)) * (H - PAD * 2);

  const activeIdx = hoverIdx !== null ? hoverIdx : data.length - 1;
  const cur = data[activeIdx];
  const up = cur.c >= cur.o;

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-2 pb-2">
        <div>
          <p className="text-[12px] font-semibold text-[var(--text-secondary)]">Sunlit nap index ({cur.d})</p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="text-[28px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[var(--text-primary)]">
              {cur.c}
            </span>
            <span className="rounded-full bg-[var(--component-accent)]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--component-accent)]">
              {up ? `+${cur.c - cur.o}` : `${cur.c - cur.o}`} pts
            </span>
          </div>
        </div>
        <div className="flex rounded-xl bg-[var(--sunken)] p-0.5">
          {Object.keys(SERIES).map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={range === r}
              onClick={() => { setRange(r); setHoverIdx(null); }}
              className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                range === r ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-2 flex gap-4 font-mono text-[10px] tabular-nums text-[var(--text-subtle)]">
        <span>O {cur.o}</span>
        <span>H {cur.h}</span>
        <span>L {cur.l}</span>
        <span>C {cur.c}</span>
      </div>

      <div onMouseLeave={() => setHoverIdx(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} className="h-[154px] w-full" role="img" aria-label="OHLC nap candlestick chart">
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

          {data.map((d, i) => {
            const cx = PAD + (i + 0.5) * ((W - PAD * 2) / data.length);
            const isUp = d.c >= d.o;
            const isAct = i === activeIdx;
            const bodyTop = yOf(Math.max(d.o, d.c));
            const bodyBot = yOf(Math.min(d.o, d.c));
            const bodyH = Math.max(4, bodyBot - bodyTop);
            return (
              <g key={d.d} onMouseEnter={() => setHoverIdx(i)} className="cursor-pointer">
                <rect x={cx - 22} y={0} width={44} height={H} fill="transparent" />
                {isAct && (
                  <line x1={cx} x2={cx} y1={PAD} y2={H - PAD} stroke="var(--component-accent)" strokeOpacity="0.28" strokeDasharray="3 3" />
                )}
                <line
                  x1={cx}
                  x2={cx}
                  y1={yOf(d.h)}
                  y2={yOf(d.l)}
                  stroke={isUp ? '#007AFF' : 'var(--text-primary)'}
                  strokeWidth={isAct ? '2.2' : '1.5'}
                />
                <rect
                  x={cx - 10}
                  y={bodyTop}
                  width={20}
                  height={bodyH}
                  rx={4}
                  fill={isUp ? '#007AFF' : 'var(--surface)'}
                  stroke={isUp ? '#007AFF' : 'var(--text-primary)'}
                  strokeWidth="1.6"
                />
              </g>
            );
          })}
        </svg>
        <div className="mt-1 flex justify-around px-3 font-mono text-[10px] text-[var(--text-subtle)]">
          {data.map((d, i) => (
            <span key={d.d} className={i === activeIdx ? 'font-semibold text-[var(--component-accent)]' : ''}>
              {d.d}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
