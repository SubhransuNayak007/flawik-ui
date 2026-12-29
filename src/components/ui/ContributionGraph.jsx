import React, { useMemo, useState } from 'react';

/**
 * ContributionGraph — monochrome + blue activity heatmap grid with hover
 * readout. Adapted from shadcnblocks/kibo (MIT).
 */
export default function ContributionGraph({ weeks = 16, className = '' }) {
  const [hovered, setHovered] = useState(null);

  const cells = useMemo(
    () =>
      Array.from({ length: weeks * 7 }, (_, i) => {
        const level = (i * 7 + (i % 5) * 3) % 5;
        return { id: i, level };
      }),
    [weeks]
  );

  const levelCls = [
    'bg-[var(--sunken)]',
    'bg-[var(--component-accent,#007aff)]/25',
    'bg-[var(--component-accent,#007aff)]/50',
    'bg-[var(--component-accent,#007aff)]/75',
    'bg-[var(--component-accent,#007aff)]',
  ];

  return (
    <div className={`flex flex-col gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <div className="flex items-center justify-between text-[12.5px]">
        <span className="font-semibold text-[var(--text-primary)]">Cat nap heatmap</span>
        <span className="font-mono text-[11.5px] text-[var(--text-subtle)]">
          {hovered !== null ? `Day ${hovered.id + 1}: level ${hovered.level}` : `${weeks} weeks`}
        </span>
      </div>
      <div className="grid grid-flow-col grid-rows-7 gap-1.5">
        {cells.map((cell) => (
          <button
            key={cell.id}
            type="button"
            aria-label={`Day ${cell.id + 1}, activity level ${cell.level}`}
            onMouseEnter={() => setHovered(cell)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(cell)}
            className={`h-3.5 w-3.5 cursor-pointer rounded-[4px] transition-transform hover:scale-125 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${levelCls[cell.level]}`}
          />
        ))}
      </div>
    </div>
  );
}
