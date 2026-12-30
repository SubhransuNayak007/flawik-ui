import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * TwentyFirstLoadingSpinner — switchable ring, dots, and bars loading
 * indicator in pure neutral and blue accent tokens.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstLoadingSpinner({ className = '' }) {
  const [variant, setVariant] = useState('ring');

  return (
    <div className={`flex flex-col items-center gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-8 py-6 ${className}`}>
      <div className="flex h-12 w-24 items-center justify-center" role="status" aria-label="Loading">
        {variant === 'ring' && (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 0.85, repeat: Infinity, ease: 'linear' }}
            className="h-9 w-9 rounded-full border-[3px] border-[var(--sunken)] border-t-[var(--component-accent,#007aff)]"
          />
        )}
        {variant === 'dots' && (
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -7, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.75, repeat: Infinity, delay: i * 0.14 }}
                className="h-2.5 w-2.5 rounded-full bg-[var(--component-accent,#007aff)]"
              />
            ))}
          </div>
        )}
        {variant === 'bars' && (
          <div className="flex h-8 items-center gap-1">
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                animate={{ scaleY: [0.35, 1, 0.35] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.12 }}
                className="h-7 w-1.5 origin-center rounded-full bg-[var(--component-accent,#007aff)]"
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-0.5">
        {['ring', 'dots', 'bars'].map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={variant === v}
            onClick={() => setVariant(v)}
            className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              variant === v ? 'bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-xs' : 'text-[var(--text-secondary)]'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
