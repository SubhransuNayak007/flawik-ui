import React from 'react';

/**
 * MagicDottedMap — minimalist monochrome dotted world-map visualization grid.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicDottedMap() {
  const dots = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 18; c++) {
      const active = (r === 2 && c === 4) || (r === 3 && c === 9) || (r === 5 && c === 13);
      const visible = (r + c) % 2 === 0 || r === 3 || r === 4;
      if (visible) dots.push({ r, c, active });
    }
  }
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <svg viewBox="0 0 360 180" className="h-32 w-64" role="img" aria-label="Dotted map grid">
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.c * 20 + 10}
            cy={d.r * 20 + 10}
            r={d.active ? 4.5 : 2}
            fill={d.active ? 'var(--component-accent)' : 'var(--border-strong)'}
          />
        ))}
      </svg>
    </div>
  );
}
