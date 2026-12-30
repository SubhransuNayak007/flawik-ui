import React, { useState } from 'react';

/**
 * InteractiveGridPattern — hoverable square matrix lighting cells smoothly with the blue accent.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function InteractiveGridPattern({ cols = 9, rows = 5, className = '' }) {
  const [active, setActive] = useState(null);
  const total = cols * rows;

  return (
    <div
      className={`grid h-full w-full ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      onMouseLeave={() => setActive(null)}
    >
      {Array.from({ length: total }).map((_, idx) => {
        const isLit = active === idx;
        return (
          <div
            key={idx}
            onMouseEnter={() => setActive(idx)}
            className="border-[0.5px] border-[var(--border)] transition-colors duration-200"
            style={{
              backgroundColor: isLit ? 'color-mix(in srgb, var(--component-accent) 26%, transparent)' : 'transparent',
            }}
          />
        );
      })}
    </div>
  );
}
