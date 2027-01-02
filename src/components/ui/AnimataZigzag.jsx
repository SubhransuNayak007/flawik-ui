import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function Placeholder() {
  return (
    <div className="flex h-full max-h-full min-h-64 min-w-72 max-w-full items-center justify-center p-6">
      <div
        data-placeholder
        className="rounded-md bg-[var(--text-primary)] px-4 py-2 text-sm font-semibold text-[var(--text-inverse)]"
      >
        Zigzag reading nook
      </div>
    </div>
  );
}

/**
 * AnimataZigzag — geometric chevron/zigzag CSS background pattern.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataZigzag({
  color = 'var(--border-strong)',
  size = 10,
  children,
  className,
}) {
  return (
    <div className={cn('bg-[var(--bg)]', className)}>
      <div
        className="h-full w-full"
        key={`zigzag-${color}-${size}`}
        style={{
          background: `linear-gradient(135deg, ${color} 25%, transparent 25%) -${size}px 0,
            linear-gradient(225deg, ${color} 25%, transparent 25%) -${size}px 0,
            linear-gradient(315deg, ${color} 25%, transparent 25%),
            linear-gradient(45deg, ${color} 25%, transparent 25%)`,
          backgroundSize: `calc(2 * ${size}px) calc(2 * ${size}px)`,
        }}
      >
        {children ?? <Placeholder />}
      </div>
    </div>
  );
}
