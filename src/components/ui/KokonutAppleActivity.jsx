import React from 'react';

const RINGS = [
  { r: 44, pct: 0.82, color: '#007AFF', label: 'Naps' },
  { r: 32, pct: 0.64, color: 'var(--text-primary)', label: 'Patrol' },
  { r: 20, pct: 0.9, color: '#4DA3FF', label: 'Rest' },
];

/**
 * KokonutAppleActivity — concentric monochrome & blue activity ring summary card.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAppleActivity() {
  return (
    <div className="flex w-full max-w-[300px] items-center gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <svg width="108" height="108" viewBox="0 0 108 108" className="shrink-0 -rotate-90">
        {RINGS.map((ring) => {
          const c = 2 * Math.PI * ring.r;
          return (
            <g key={ring.label}>
              <circle cx="54" cy="54" r={ring.r} fill="none" stroke="var(--border)" strokeWidth="8" />
              <circle cx="54" cy="54" r={ring.r} fill="none" stroke={ring.color} strokeWidth="8" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - ring.pct)} />
            </g>
          );
        })}
      </svg>
      <div className="space-y-1.5 text-[12px]">
        {RINGS.map((r) => (
          <div key={r.label}>
            <span className="font-semibold text-[var(--text-primary)]">{r.label}</span>{' '}
            <span className="font-mono tabular-nums text-[var(--text-secondary)]">{Math.round(r.pct * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
