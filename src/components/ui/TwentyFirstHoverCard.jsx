import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * TwentyFirstHoverCard — interactive trigger revealing a spring-positioned
 * profile preview card on hover or focus.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstHoverCard({ className = '' }) {
  const [open, setOpen] = useState(false);
  const [following, setFollowing] = useState(false);

  return (
    <div
      className={`relative flex h-56 w-full max-w-[320px] items-start justify-center pt-6 ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] underline decoration-[var(--component-accent,#007aff)] underline-offset-4 transition-colors hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        @flawikcats
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="absolute top-16 z-20 w-[268px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.38)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--sunken)] text-[13px] font-semibold text-[var(--text-primary)]">
                FC
              </div>
              <button
                type="button"
                aria-pressed={following}
                onClick={() => setFollowing((v) => !v)}
                className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                  following ? 'bg-[var(--sunken)] text-[var(--text-primary)]' : 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                }`}
              >
                {following ? 'Following' : 'Follow'}
              </button>
            </div>
            <p className="mt-2.5 text-[14px] font-semibold text-[var(--text-primary)]">Flawik Cat Archive</p>
            <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">
              Open-source monochrome UI components, WebGL2 glass lenses, and quiet sunny reading benches.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
