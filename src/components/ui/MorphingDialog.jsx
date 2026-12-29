import React, { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * MorphingDialog — a card that smoothly morphs into an expanded dialog via
 * shared Framer Motion layoutId geometry, with Escape close and backdrop blur.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function MorphingDialog({
  title,
  subtitle,
  eyebrow,
  summary,
  details = [],
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const id = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const spring = reduceMotion
    ? { duration: 0 }
    : { type: 'spring', stiffness: 360, damping: 32, mass: 0.9 };

  return (
    <>
      <motion.button
        type="button"
        layoutId={`md-card-${id}`}
        onClick={() => setOpen(true)}
        transition={spring}
        className={`group flex w-full cursor-pointer flex-col items-start gap-2 rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5 text-left shadow-[0_8px_24px_-16px_rgba(0,0,0,0.22)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
      >
        {eyebrow && (
          <span className="text-[12px] font-semibold text-[var(--component-accent,#007aff)]">
            {eyebrow}
          </span>
        )}
        <motion.span
          layoutId={`md-title-${id}`}
          className="text-[18px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--text-primary)]"
        >
          {title}
        </motion.span>
        {subtitle && (
          <motion.span
            layoutId={`md-sub-${id}`}
            className="text-[13px] leading-[1.45] text-[var(--text-secondary)]"
          >
            {subtitle}
          </motion.span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/45 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={title}
              layoutId={`md-card-${id}`}
              transition={spring}
              className="relative z-10 w-full max-w-[460px] rounded-[28px] border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.5)]"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
                className="absolute right-4 top-4 grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              >
                <X className="h-4 w-4" />
              </button>

              {eyebrow && (
                <p className="text-[12px] font-semibold text-[var(--component-accent,#007aff)]">
                  {eyebrow}
                </p>
              )}
              <motion.h2
                layoutId={`md-title-${id}`}
                className="mt-1 pr-10 text-[24px] font-semibold leading-[1.2] tracking-[-0.025em] text-[var(--text-primary)]"
              >
                {title}
              </motion.h2>
              {subtitle && (
                <motion.p
                  layoutId={`md-sub-${id}`}
                  className="mt-1.5 text-[14px] text-[var(--text-secondary)]"
                >
                  {subtitle}
                </motion.p>
              )}
              {summary && (
                <p className="mt-4 text-[14px] leading-[1.6] text-[var(--text-primary)]">
                  {summary}
                </p>
              )}
              {details.length > 0 && (
                <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4">
                  {details.map((row) => (
                    <div key={row.label}>
                      <dt className="text-[11.5px] text-[var(--text-subtle)]">{row.label}</dt>
                      <dd className="mt-0.5 text-[13.5px] font-semibold text-[var(--text-primary)]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
