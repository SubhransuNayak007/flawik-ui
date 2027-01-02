import React from 'react';

const POINTS = '10,85 50,72 90,78 130,48 170,56 210,24 250,32';

/**
 * CultIllustrationGraph — crisp monochrome + blue SVG trend line card.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultIllustrationGraph({
  label = 'Cat Index Queries',
  metric = '14.2k / hr',
  className = '',
}) {
  return (
    <div
      className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}
    >
      <div className="flex items-baseline justify-between pb-2">
        <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">{label}</span>
        <span className="font-mono text-[12px] font-semibold text-[var(--component-accent,#007AFF)] tabular-nums">
          {metric}
        </span>
      </div>
      <svg viewBox="0 0 260 100" fill="none" aria-hidden="true" className="w-full h-auto">
        <line x1="0" y1="25" x2="260" y2="25" stroke="var(--border)" strokeDasharray="3 3" />
        <line x1="0" y1="60" x2="260" y2="60" stroke="var(--border)" strokeDasharray="3 3" />
        <polyline
          points={POINTS}
          stroke="var(--component-accent,#007AFF)"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="210" cy="24" r="4" fill="var(--component-accent,#007AFF)" />
      </svg>
    </div>
  );
}
