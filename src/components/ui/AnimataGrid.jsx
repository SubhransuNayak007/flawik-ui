import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function Placeholder({ size = 20 }) {
  const widthSpread = 20;
  const heightSpread = 10;
  return (
    <div
      style={{
        minWidth: `min(${widthSpread * size + 1}px, 100%)`,
        minHeight: `${heightSpread * size + 1}px`,
      }}
      className="flex h-full max-h-full w-full max-w-full items-center justify-center p-6"
    >
      <div
        data-placeholder
        className="rounded-md bg-[var(--text-primary)] px-4 py-2 text-sm font-semibold text-[var(--text-inverse)]"
      >
        Archive index grid
      </div>
    </div>
  );
}

/**
 * AnimataGrid — crisp orthogonal CSS grid background pattern.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataGrid({
  color = 'var(--border)',
  size = 20,
  children,
  className,
  style,
}) {
  return (
    <div
      style={{
        ...style,
        backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(to right, ${color} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
      }}
      className={cn('bg-[var(--bg)]', className)}
    >
      {children ?? <Placeholder size={size} />}
    </div>
  );
}
