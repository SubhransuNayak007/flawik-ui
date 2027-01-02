import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const DEFAULT_LINKS = ['Catalog', 'Cats', 'Recipes', 'Tokens'];

export default function RbBubbleMenu({ links = DEFAULT_LINKS, className = '' }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(links[0]);

  return (
    <div className={`relative flex flex-col items-center gap-3 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[var(--shadow-sm)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        {open ? 'Close menu' : `Menu: ${active}`}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {links.map((link, i) => (
              <motion.button
                key={link}
                type="button"
                initial={reduced ? undefined : { opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: reduced ? 0 : i * 0.04, type: 'spring', stiffness: 320, damping: 22 }}
                onClick={() => {
                  setActive(link);
                  setOpen(false);
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                  active === link
                    ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)] text-[var(--component-accent,#007aff)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {link}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
