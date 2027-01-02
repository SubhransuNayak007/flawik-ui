import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const STYLES = [
  'font-semibold tracking-tight text-[var(--text-primary)]',
  'font-mono tracking-[0.04em] text-[var(--component-accent,#007AFF)]',
  'font-semibold tracking-[0.02em] text-[var(--text-secondary)]',
];

/**
 * CultPixelHeadingWord — whole-heading stepped font-variant cycler on hover or click.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultPixelHeadingWord({
  children = 'Feline Catalog',
  autoSwap = false,
  className = '',
}) {
  const [idx, setIdx] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!autoSwap || reduced) return undefined;
    const id = setInterval(() => setIdx((i) => (i + 1) % STYLES.length), 1600);
    return () => clearInterval(id);
  }, [autoSwap, reduced]);

  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % STYLES.length)}
      onMouseEnter={() => !reduced && setIdx((i) => (i + 1) % STYLES.length)}
      className={`rounded-xl px-3 py-1 text-3xl sm:text-4xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${STYLES[idx]} ${className}`}
    >
      {children}
    </button>
  );
}
