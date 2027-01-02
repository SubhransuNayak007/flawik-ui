import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimataNotifyUserInfo — timeline-connected activity notification card with staggered reveal.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataNotifyUserInfo({
  botName = 'Catalog Bot',
  userName = 'Miso',
  noteTopic = 'feline optics',
  roomName = 'Reading Room B',
  pointsEarned = '12 pts',
  weekTotal = '180 pts',
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative w-[400px] max-w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text-primary)] shadow-md"
      role="alert"
      aria-live="polite"
    >
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: prefersReduced ? 0 : 0.2, duration: 0.3 }}
        className="relative mb-3 flex items-center"
      >
        <div className="mr-3 flex h-8 w-8 items-center justify-center rounded-md bg-[var(--component-accent-fill)] text-sm font-semibold text-[var(--text-inverse)]">
          {botName[0]}
        </div>
        <span className="text-sm font-semibold text-[var(--text-secondary)]">{botName}</span>
      </motion.div>

      <div className="relative">
        <motion.div
          initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: prefersReduced ? 0 : 0.35, duration: 0.45, ease: 'easeInOut' }}
          style={{ originY: 0 }}
          className="absolute bottom-2 left-[14px] top-1 w-0.5 bg-[var(--border-strong)]"
        />

        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: prefersReduced ? 0 : 0.45, duration: 0.4 }}
          className="mb-3 ml-10 text-sm text-[var(--text-primary)]"
        >
          <p>
            Hey {userName}, your field note on {noteTopic} was pinned in{' '}
            <span className="font-semibold text-[var(--component-accent)] underline">
              {roomName}
            </span>{' '}
            for the evening study session.
          </p>
        </motion.div>

        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: prefersReduced ? 0 : 0.6, duration: 0.4 }}
          className="ml-10 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3"
        >
          <p className="text-xs text-[var(--text-secondary)]">
            You earned {pointsEarned} for this citation. Weekly archive total: {weekTotal}.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
