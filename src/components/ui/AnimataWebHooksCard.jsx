import React, { useState } from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataWebHooksCard — dual-node webhook bridge that animates a signal pulse on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataWebHooksCard({
  leftBoxElem = 'Catalog Event',
  rightBoxElem = 'Reading Room',
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative h-24 w-[400px] max-w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={cn(
          'relative z-10 flex h-24 w-36 items-center justify-center rounded-2xl border-2 bg-[var(--surface)] p-3 text-center text-sm font-semibold leading-tight text-[var(--text-primary)] shadow-sm transition-colors duration-300',
          isHovered ? 'border-[var(--component-accent)]' : 'border-[var(--border)]',
        )}
      >
        <span>{leftBoxElem}</span>
      </div>

      <div
        className={cn(
          'absolute left-36 top-1/2 w-[112px] -translate-y-1/2 border-t-4 transition-colors duration-300',
          isHovered
            ? 'border-solid border-[var(--component-accent)]'
            : 'border-dotted border-[var(--border-strong)]',
        )}
      />

      <div
        className={cn(
          'absolute left-[138px] top-1/2 h-5 w-5 -translate-y-1/2 rounded-full transition-[transform,background-color] duration-500',
          isHovered
            ? 'translate-x-[104px] bg-[var(--component-accent)]'
            : 'bg-[var(--border-strong)]',
        )}
      />

      <div
        className={cn(
          'absolute right-0 top-0 z-10 flex h-24 w-36 items-center justify-center rounded-2xl border-2 bg-[var(--surface)] p-3 text-center text-sm font-semibold leading-tight text-[var(--text-primary)] shadow-sm transition-colors duration-300',
          isHovered ? 'border-[var(--component-accent)]' : 'border-[var(--border)]',
        )}
      >
        <span>{rightBoxElem}</span>
      </div>
    </div>
  );
}
