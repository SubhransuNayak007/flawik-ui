import React from 'react';
import { Check } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataConfirmationMessage — expanding confirmation pill followed by a summary card.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataConfirmationMessage({
  successMessage = 'Catalog Updated',
  labelName = 'Flawik Archive',
  labelMessage = 'All reading room entries have been verified and indexed on Shelf B.',
  backgroundClassName,
  containerClassName,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div className={cn('relative flex items-center justify-center py-12', containerClassName)}>
      <div
        className={cn(
          'absolute inset-0 -z-10 h-full w-full rounded-2xl bg-[var(--sunken)]',
          backgroundClassName,
        )}
      />

      <div className="flex max-w-lg flex-col items-center justify-center px-4">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="flex h-16 items-center gap-3 rounded-full bg-[var(--component-accent-fill)] pl-4 pr-6 text-[var(--text-inverse)] shadow-md"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20">
            <Check className="h-5 w-5" aria-hidden="true" />
          </div>
          <motion.span
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: prefersReduced ? 0 : 0.25, duration: 0.45 }}
            className="whitespace-nowrap text-base font-semibold"
          >
            {successMessage}
          </motion.span>
        </motion.div>

        <motion.div
          className="mt-4 w-full max-w-md"
          initial={prefersReduced ? { opacity: 1 } : { y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: prefersReduced ? 0 : 0.5, duration: 0.45 }}
        >
          <div className="flex w-full gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-md">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-sm font-semibold text-[var(--text-inverse)]">
              {labelName[0]}
            </div>
            <div className="flex flex-col gap-1 text-[var(--text-primary)]">
              <p className="text-base font-semibold leading-tight">{labelName}</p>
              <p className="text-sm text-[var(--text-secondary)]">
                {labelMessage.length > 200 ? `${labelMessage.slice(0, 197)}...` : labelMessage}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
