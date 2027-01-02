import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function Placeholder() {
  return (
    <div className="flex h-full min-h-64 w-full min-w-72 items-center justify-center p-6">
      <div
        data-placeholder
        className="rounded-md bg-[var(--text-primary)] px-4 py-2 text-sm font-semibold text-[var(--text-inverse)]"
      >
        Dotted reading mat
      </div>
    </div>
  );
}

/**
 * AnimataDot — radial-gradient dot matrix background pattern.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataDot({
  color = 'var(--border-strong)',
  size = 1,
  spacing = 10,
  children,
  className,
  style,
}) {
  return (
    <div
      style={{
        ...style,
        backgroundImage: `radial-gradient(${color} ${size}px, transparent ${size}px)`,
        backgroundSize: `calc(${spacing} * ${size}px) calc(${spacing} * ${size}px)`,
      }}
      className={cn('bg-[var(--bg)]', className)}
    >
      {children ?? <Placeholder />}
    </div>
  );
}
