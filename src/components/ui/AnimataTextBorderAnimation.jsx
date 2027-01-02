import React, { useEffect, useState } from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataTextBorderAnimation — directional underline wipe that enters from the left and exits to the right.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataTextBorderAnimation({ text = 'Catalog', className = '' }) {
  const [isHoveredIn, setIsHoveredIn] = useState(false);
  const [isHoveredOut, setIsHoveredOut] = useState(false);

  const handleHover = () => setIsHoveredIn(true);
  const handleHoverExit = () => {
    setIsHoveredIn(false);
    setIsHoveredOut(true);
  };

  useEffect(() => {
    if (!isHoveredOut) return undefined;
    const timer = setTimeout(() => setIsHoveredOut(false), 300);
    return () => clearTimeout(timer);
  }, [isHoveredOut]);

  return (
    <div
      onMouseEnter={handleHover}
      onMouseLeave={handleHoverExit}
      className="cursor-pointer overflow-hidden"
    >
      <span className={cn('text-3xl font-semibold text-[var(--text-primary)]', className)}>
        {text}
      </span>
      <div className="relative mt-1 h-1 w-full">
        <div
          className={cn(
            'absolute left-0 top-0 h-full w-full bg-[var(--component-accent)] transition-[transform,opacity] duration-300 motion-reduce:transition-none',
            isHoveredIn ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0',
          )}
        />
        <div
          className={cn(
            'absolute left-0 top-0 h-full w-full translate-x-0 bg-[var(--component-accent)] opacity-0 transition-[transform,opacity] duration-300 motion-reduce:transition-none',
            isHoveredOut && 'translate-x-full opacity-100',
          )}
        />
      </div>
    </div>
  );
}
