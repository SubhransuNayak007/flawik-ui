import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bookmark } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * TwentyFirstBookmarkButton — spring-animated save toggle pill with live
 * tabular counter and crisp fill state transition.
 * Inspired by serafimcloud/21st (MIT).
 */
export default function TwentyFirstBookmarkButton({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [saved, setSaved] = useState(false);
  const count = saved ? 129 : 128;

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <motion.button
        type="button"
        aria-pressed={saved}
        onClick={() => setSaved((s) => !s)}
        whileTap={reduceMotion ? undefined : { scale: 0.94 }}
        transition={{ type: 'spring', stiffness: 450, damping: 24 }}
        className={`flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-[13px] font-semibold shadow-sm transition-colors ${
          saved
            ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
            : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--component-accent)]'
        } ${FOCUS}`}
      >
        <motion.span
          animate={reduceMotion ? undefined : { scale: saved ? [1, 1.28, 1] : 1 }}
          transition={{ duration: 0.28 }}
          className="inline-flex"
        >
          <Bookmark className={`h-4 w-4 ${saved ? 'fill-white' : ''}`} />
        </motion.span>
        <span>{saved ? 'Bookmarked' : 'Bookmark'}</span>
        <span
          className={`rounded-full px-2 py-0.5 font-mono text-[11px] tabular-nums ${
            saved ? 'bg-white/20 text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
          }`}
        >
          {count}
        </span>
      </motion.button>
      <p className="text-[11px] text-[var(--text-secondary)]">
        {saved ? 'Saved to your specimen shelf' : 'Click to save to your shelf'}
      </p>
    </div>
  );
}
