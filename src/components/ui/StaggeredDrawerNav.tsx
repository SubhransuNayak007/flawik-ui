import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export interface StaggeredDrawerNavProps {
  links?: string[];
  className?: string;
}

const DEFAULT_LINKS = ['Overview', 'Buttons', 'Cards', 'Motion', 'Cat Index'];

export default function StaggeredDrawerNav({
  links = DEFAULT_LINKS,
  className = '',
}: StaggeredDrawerNavProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(links[0]);

  return (
    <div className={`relative h-72 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)] ${className}`}>
      <div className="flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span className="text-[14px] font-semibold text-[var(--text-primary)]">Flawik</span>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-30 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            {open ? <X className="h-3.5 w-3.5" aria-hidden="true" /> : <Menu className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        <div>
          <p className="text-[12px] text-[var(--text-secondary)]">Current destination</p>
          <p className="text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">{active}</p>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 z-10 w-[72%] bg-[var(--component-accent,#007aff)]"
            />
            <motion.nav
              aria-label="Staggered drawer navigation"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 z-20 flex w-[70%] flex-col justify-center gap-1 border-l border-[var(--border)] bg-[var(--surface)] px-6 shadow-xl"
            >
              {links.map((label, idx) => (
                <motion.button
                  key={label}
                  type="button"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.14 + idx * 0.05, duration: 0.25 }}
                  onClick={() => {
                    setActive(label);
                    setOpen(false);
                  }}
                  className="flex items-baseline gap-3 rounded-lg px-2 py-1.5 text-left outline-none transition-colors hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                >
                  <span
                    className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]"
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                    {label}
                  </span>
                </motion.button>
              ))}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
