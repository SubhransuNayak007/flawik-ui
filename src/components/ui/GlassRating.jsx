import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';

/**
 * GlassRating — interactive liquid glass star rating bar with hover preview
 * and crisp spring pop on selection.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassRating({ value = 4, max = 5, onChange, className = '' }) {
  const [hover, setHover] = useState(0);
  const reduceMotion = useReducedMotion();
  const display = hover || value;

  return (
    <div
      role="radiogroup"
      aria-label="Rating"
      onMouseLeave={() => setHover(0)}
      className={`inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/75 px-3 py-2 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_28px_-16px_rgba(0,0,0,0.4)] ${className}`}
    >
      {Array.from({ length: max }, (_, idx) => {
        const starVal = idx + 1;
        const filled = starVal <= display;
        return (
          <motion.button
            key={starVal}
            type="button"
            role="radio"
            aria-checked={value === starVal}
            aria-label={`${starVal} out of ${max}`}
            onMouseEnter={() => setHover(starVal)}
            onClick={() => onChange?.(starVal)}
            whileTap={reduceMotion ? undefined : { scale: 0.8 }}
            whileHover={reduceMotion ? undefined : { scale: 1.15 }}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <Star
              className={`h-5 w-5 transition-colors ${
                filled
                  ? 'fill-[var(--component-accent,#007aff)] text-[var(--component-accent,#007aff)]'
                  : 'fill-transparent text-[var(--text-subtle)]'
              }`}
            />
          </motion.button>
        );
      })}
    </div>
  );
}
