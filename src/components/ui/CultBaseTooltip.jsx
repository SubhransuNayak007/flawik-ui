import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * CultBaseTooltip — accessible hover/focus tooltip pill with instant keyboard support.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultBaseTooltip({
  content = 'Cataloged in Feline Archive',
  side = 'top',
  children,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const tipId = useId();
  const reduced = useReducedMotion();

  const posClass =
    side === 'bottom'
      ? 'top-full left-1/2 -translate-x-1/2 mt-2'
      : 'bottom-full left-1/2 -translate-x-1/2 mb-2';

  return (
    <span
      className={`relative inline-flex ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span aria-describedby={open ? tipId : undefined}>{children}</span>
      <AnimatePresence>
        {open && (
          <motion.span
            id={tipId}
            role="tooltip"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: side === 'bottom' ? -4 : 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className={`pointer-events-none absolute z-40 whitespace-nowrap rounded-xl bg-[var(--text-primary)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--text-inverse)] shadow-md ${posClass}`}
          >
            {content}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
