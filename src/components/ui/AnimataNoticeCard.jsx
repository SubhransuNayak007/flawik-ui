import React, { useState } from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataNoticeCard — interactive notice card with a sliding acknowledgement toggle.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataNoticeCard({
  acceptText = 'Acknowledge',
  title = 'Quiet hours notice',
  description = 'Reading Room B closes early today for shelf dusting and afternoon cat naps.',
}) {
  const [isAccepted, setIsAccepted] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative w-72">
      <motion.div
        className="absolute inset-0 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-md"
        animate={prefersReduced ? undefined : { scale: isAccepted ? 0.97 : 1 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      />

      <button
        type="button"
        aria-pressed={isAccepted}
        className="relative z-10 w-full cursor-pointer rounded-3xl border-0 bg-transparent p-6 text-center text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
        onClick={() => setIsAccepted((prev) => !prev)}
      >
        <div className="flex flex-col items-center">
          <AlertTriangle className="h-9 w-9 text-[var(--component-accent)]" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold leading-tight">{title}</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{description}</p>

          <div
            className={cn(
              'relative mt-6 flex h-11 w-full items-center rounded-xl border border-[var(--border)] px-1 transition-colors duration-300',
              isAccepted ? 'bg-[var(--component-accent-fill)]' : 'bg-[var(--sunken)]',
            )}
          >
            <div
              className={cn(
                'h-9 w-1/2 rounded-lg bg-[var(--surface)] shadow-sm transition-transform duration-300',
                isAccepted && 'translate-x-full',
              )}
            />

            <span
              className={cn(
                'absolute right-3 flex items-center gap-1 text-xs font-semibold text-[var(--component-accent)] transition-opacity duration-300',
                isAccepted ? 'opacity-0' : 'opacity-100',
              )}
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              {acceptText}
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}
