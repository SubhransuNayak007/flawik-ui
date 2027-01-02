import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const DEFAULT_LINKS = ['Shelf Overview', 'Miso Notes', 'Biscuit Index', 'Nori Lab'];

export default function RbStaggeredMenu({ links = DEFAULT_LINKS, className = '' }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState(links[0]);

  return (
    <div className={`w-full max-w-[320px] rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">Directory</span>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--elevated)] px-2.5 py-1 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          {open ? 'Hide' : 'Show'}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mt-3 flex flex-col gap-1.5"
          >
            {links.map((link, i) => (
              <motion.li
                key={link}
                initial={reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, x: -8 }}
                transition={{ duration: 0.2, delay: reduced ? 0 : i * 0.05 }}
              >
                <button
                  type="button"
                  onClick={() => setActive(link)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-[13px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                    active === link
                      ? 'bg-[var(--sunken)] font-semibold text-[var(--component-accent,#007aff)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--sunken)]'
                  }`}
                >
                  <span>{link}</span>
                  <span className="text-[11px] text-[var(--text-subtle)]">0{i + 1}</span>
                </button>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
