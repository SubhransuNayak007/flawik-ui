import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const MODES = ['mono', 'contrast', 'accent'];

/**
 * CultPixelHeadingCharacter — per-character stepped display heading that cycles typographic treatments on hover.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultPixelHeadingCharacter({
  text = 'Cat Index',
  className = '',
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const reduced = useReducedMotion();

  return (
    <h3
      className={`inline-flex flex-wrap items-baseline text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] ${className}`}
    >
      {Array.from(text).map((char, i) => {
        const isHot = hoveredIdx === i;
        const mode = MODES[i % MODES.length];
        return (
          <span
            key={`${i}-${char}`}
            onMouseEnter={() => !reduced && setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            className={`inline-block transition-transform duration-150 ${
              char === ' ' ? 'w-2.5' : ''
            } ${
              isHot
                ? `font-mono -translate-y-0.5 ${
                    mode === 'accent'
                      ? 'text-[var(--component-accent,#007AFF)]'
                      : 'text-[var(--text-secondary)]'
                  }`
                : ''
            }`}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        );
      })}
    </h3>
  );
}
