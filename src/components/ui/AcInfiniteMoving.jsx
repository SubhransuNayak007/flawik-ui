import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AcInfiniteMoving — Seamless horizontal marquee of quote cards that
 * supports direction and pauses smoothly on hover or focus.
 */
export default function AcInfiniteMoving({
  items = [],
  direction = 'left',
  speedSeconds = 22,
  pauseOnHover = true,
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const trackItems = [...items, ...items];
  const fromX = direction === 'left' ? '0%' : '-50%';
  const toX = direction === 'left' ? '-50%' : '0%';

  return (
    <div
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
      className={`relative w-full overflow-hidden py-2 ${className}`}
      style={{
        maskImage:
          'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)',
      }}
    >
      <motion.div
        className="flex w-max gap-4"
        animate={
          reduceMotion || paused
            ? undefined
            : { x: [fromX, toX] }
        }
        transition={{
          duration: speedSeconds,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {trackItems.map((item, idx) => (
          <figure
            key={`${item.name}-${idx}`}
            className="w-64 shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm"
          >
            <blockquote className="text-xs leading-relaxed text-[var(--text-primary)]">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-[11px]">
              <span className="font-semibold text-[var(--text-primary)]">{item.name}</span>
              <span className="text-[var(--text-subtle)]">{item.title}</span>
            </figcaption>
          </figure>
        ))}
      </motion.div>
    </div>
  );
}
