import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * CultExpandable — smooth spring-animated expandable card with accessible toggle trigger.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultExpandable({
  title = 'Moon Cat Care Guide',
  summary = 'Daily feeding, brushing, and quiet shelf hours.',
  details = 'Brush coat twice weekly with a soft bristle comb. Keep fresh water near the east window and dim lamps after 21:00.',
  defaultExpanded = false,
  className = '',
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const reduced = useReducedMotion();

  return (
    <div
      className={`w-full max-w-[360px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xs ${className}`}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-start justify-between gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] rounded-lg"
      >
        <div>
          <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">{title}</h3>
          <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">{summary}</p>
        </div>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`mt-0.5 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 ${
            expanded ? 'rotate-180 text-[var(--component-accent,#007AFF)]' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-3 border-t border-[var(--border)] pt-3 text-[12.5px] leading-relaxed text-[var(--text-secondary)]"
          >
            {details}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
