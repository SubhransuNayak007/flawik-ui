import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_ITEMS = [
  'Miso UI',
  'Biscuit Kit',
  'Nori Primitives',
  'Whisker Grid',
  'Purr Motion',
  'Catnip Tokens',
];

export default function RbLogoLoop({
  items = DEFAULT_ITEMS,
  duration = 16,
  pauseOnHover = true,
  className = '',
}) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const track = [...items, ...items];

  return (
    <div
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
      className={`relative w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-4 ${className}`}
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 12%, black 88%, transparent)',
      }}
    >
      <motion.div
        className="flex w-max items-center gap-8 px-4"
        animate={reduced || paused ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {track.map((item, i) => (
          <div
            key={`${i}-${item}`}
            className="flex items-center gap-2 text-[14px] font-semibold whitespace-nowrap text-[var(--text-primary)]"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--component-accent,#007aff)]" />
            <span>{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
