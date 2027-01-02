// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
const PINS = [
  { id: 'sf', label: 'San Francisco', time: '06:12', x: 74, y: 80 },
  { id: 'ldn', label: 'London', time: '14:12', x: 204, y: 62 },
  { id: 'blr', label: 'Bengaluru', time: '19:42', x: 288, y: 112 },
  { id: 'tyo', label: 'Tokyo', time: '23:12', x: 356, y: 80 },
];
export function LwWorldMap() {
  const [selected, setSelected] = useState(PINS[2]);
  return (
    <div className="relative w-full max-w-[460px] rounded-2xl border border-neutral-800 bg-neutral-950 p-4 text-white shadow-xl">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-white">Edge nodes</span>
        <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 font-mono text-[11px] text-[#4da3ff]">
          {selected.label} · {selected.time}
        </span>
      </div>
      <svg viewBox="0 0 420 190" className="w-full rounded-xl bg-neutral-950">
        <g fill="#404040" opacity="0.85">
          {Array.from({ length: 24 }, (_, x) =>
            Array.from({ length: 10 }, (_, y) => {
              const mask =
                (x > 1 && x < 7 && y > 1 && y < 7) ||
                (x > 9 && x < 15 && y > 1 && y < 6) ||
                (x > 15 && x < 22 && y > 2 && y < 8);
              return mask ? <circle key={`${x}-${y}`} cx={14 + x * 17} cy={18 + y * 17} r={1.7} /> : null;
            })
          )}
        </g>
        <path
          d={`M ${PINS[0].x} ${PINS[0].y} Q 140 24 ${PINS[1].x} ${PINS[1].y} T ${PINS[2].x} ${PINS[2].y} Q 324 68 ${PINS[3].x} ${PINS[3].y}`}
          fill="none"
          stroke="#4da3ff"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          opacity="0.8"
        />
        {PINS.map((p) => {
          const active = selected.id === p.id;
          return (
            <g key={p.id} className="cursor-pointer" onMouseEnter={() => setSelected(p)} onClick={() => setSelected(p)}>
              <circle cx={p.x} cy={p.y} r={active ? 14 : 9} fill="#007aff" opacity={active ? 0.25 : 0.1} />
              <circle cx={p.x} cy={p.y} r={active ? 5.5 : 3.5} fill={active ? '#4da3ff' : '#a3a3a3'} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
export default LwWorldMap;
