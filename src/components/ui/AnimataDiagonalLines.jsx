import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function Placeholder() {
  return (
    <div className="flex h-full max-h-full min-h-64 min-w-72 max-w-full items-center justify-center p-6">
      <div
        data-placeholder
        className="rounded-md bg-[var(--text-primary)] px-4 py-2 text-sm font-semibold text-[var(--text-inverse)]"
      >
        Catalog shelf lines
      </div>
    </div>
  );
}

/**
 * AnimataDiagonalLines — repeating 45-degree hairline stripe pattern background.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataDiagonalLines({
  color = 'var(--border-strong)',
  spacing = 10,
  children,
  className,
}) {
  return (
    <div className={cn('bg-[var(--bg)]', className)}>
      <div
        className="h-full w-full"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${color} 0, ${color} 1px, transparent 0, transparent 50%)`,
          backgroundSize: `${spacing}px ${spacing}px`,
        }}
      >
        {children ?? <Placeholder />}
      </div>
    </div>
  );
}
