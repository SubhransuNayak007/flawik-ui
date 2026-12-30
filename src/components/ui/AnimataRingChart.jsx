import React, { useState } from 'react';

const RINGS = [
  { id: 'react', label: 'React UI', pct: 88, r: 58, color: '#007AFF' },
  { id: 'icons', label: 'Icons', pct: 100, r: 42, color: '#262626' },
  { id: 'styles', label: 'Styles', pct: 74, r: 26, color: '#737373' },
];

/**
 * AnimataRingChart — concentric multi-ring SVG progress visualization with
 * interactive hover highlight and legend percentages.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataRingChart({ className = '' }) {
  const [active, setActive] = useState('react');

  return (
    <div className={`w-full max-w-[360px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 144 144" className="h-[140px] w-[140px] shrink-0 -rotate-90" role="img" aria-label="Concentric ring chart">
          {RINGS.map((ring) => {
            const C = 2 * Math.PI * ring.r;
            const dash = C * (1 - ring.pct / 100);
            const isAct = active === ring.id;
            return (
              <g key={ring.id} onMouseEnter={() => setActive(ring.id)} className="cursor-pointer">
                <circle cx="72" cy="72" r={ring.r} fill="none" stroke="var(--sunken)" strokeWidth="10" />
                <circle
                  cx="72"
                  cy="72"
                  r={ring.r}
                  fill="none"
                  stroke={ring.color}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={dash}
                  opacity={isAct ? 1 : 0.45}
                />
              </g>
            );
          })}
        </svg>

        <div className="flex-1 space-y-2">
          {RINGS.map((ring) => (
            <button
              key={ring.id}
              type="button"
              onClick={() => setActive(ring.id)}
              onMouseEnter={() => setActive(ring.id)}
              className={`flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-[12px] ${
                active === ring.id ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
              }`}
            >
              <span>{ring.label}</span>
              <span className="font-mono text-[11px] tabular-nums">{ring.pct}%</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
