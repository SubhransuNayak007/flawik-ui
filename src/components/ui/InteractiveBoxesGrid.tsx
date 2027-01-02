import React, { useState } from 'react';

export interface InteractiveBoxesGridProps {
  rows?: number;
  cols?: number;
  className?: string;
}

export default function InteractiveBoxesGrid({
  rows = 6,
  cols = 10,
  className = '',
}: InteractiveBoxesGridProps) {
  const [lit, setLit] = useState<Record<number, number>>({});

  const lightTile = (idx: number) => {
    setLit((prev) => ({
      ...prev,
      [idx]: idx % 3 === 0 ? 2 : 1,
    }));
  };

  return (
    <div
      className={`relative h-56 w-full max-w-2xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--sunken)] ${className}`}
    >
      <div
        className="grid h-full w-full scale-[1.2] gap-[1px] p-2"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          transform: 'skewX(-26deg) skewY(10deg) scale(1.18)',
        }}
      >
        {Array.from({ length: rows * cols }, (_, idx) => {
          const state = lit[idx] ?? 0;
          return (
            <button
              key={idx}
              type="button"
              aria-label={`Tile ${idx + 1}`}
              onPointerEnter={() => lightTile(idx)}
              onClick={() => lightTile(idx)}
              className="rounded-[4px] border border-[var(--border)] outline-none transition-colors duration-300 focus-visible:ring-1 focus-visible:ring-[var(--component-accent,#007aff)]"
              style={{
                backgroundColor:
                  state === 2
                    ? 'var(--component-accent, #007aff)'
                    : state === 1
                      ? 'var(--accent)'
                      : 'var(--surface)',
              }}
            />
          );
        })}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,var(--sunken)_98%)]" />
    </div>
  );
}
