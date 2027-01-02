import React, { useState } from 'react';
import { CircleAlert } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataModal — spring-animated dialog overlay with backdrop blur and keyboard-accessible controls.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataModal({
  modalSize = 'lg',
  triggerLabel = 'Open Modal',
  title = 'Library Notice',
  description = 'Miso has claimed the sunlit reading table for the afternoon. Quiet hours remain in effect.',
  closeLabel = 'Close',
  confirmLabel = 'Understood',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={cn(
          'h-9 rounded-md bg-[var(--component-accent-fill)] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90',
          FOCUS,
        )}
      >
        {triggerLabel}
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-6">
            <button
              type="button"
              aria-label="Close modal"
              className="absolute inset-0 cursor-pointer border-0 bg-black/35 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="animata-modal-title"
              initial={reduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0, rotate: 12 }}
              animate={
                reduceMotion
                  ? { opacity: 1 }
                  : {
                      scale: 1,
                      opacity: 1,
                      rotate: 0,
                      transition: { type: 'spring', bounce: 0.25 },
                    }
              }
              exit={reduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0, rotate: 12 }}
              className={cn(
                'relative z-10 w-full cursor-default overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 text-[var(--text-primary)] shadow-xl',
                modalSize === 'sm' ? 'max-w-sm' : 'max-w-lg',
              )}
            >
              <div className="flex flex-col gap-3">
                <CircleAlert className="mx-auto text-[var(--component-accent)]" size={38} aria-hidden="true" />
                <h3 id="animata-modal-title" className="text-center text-lg font-semibold leading-tight">
                  {title}
                </h3>
                <p className="mb-1 text-center text-sm text-[var(--text-secondary)]">
                  {description}
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'h-9 w-full rounded-md border border-[var(--border)] bg-[var(--sunken)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)]',
                      FOCUS,
                    )}
                  >
                    {closeLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'h-9 w-full rounded-md bg-[var(--component-accent-fill)] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-90',
                      FOCUS,
                    )}
                  >
                    {confirmLabel}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
