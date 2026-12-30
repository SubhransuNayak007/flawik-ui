import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const MENUS = {
  elements: {
    label: 'Elements',
    items: [
      { title: 'Liquid Glass', desc: '59 WebGL2 refraction widgets.' },
      { title: 'UI for AI', desc: 'Streaming labs and agent lanes.' },
    ],
  },
  resources: {
    label: 'Resources',
    items: [
      { title: 'Icons', desc: '55,417 static and animated icons.' },
      { title: 'Styles', desc: '409 measured DESIGN.md guides.' },
    ],
  },
};

/**
 * TwentyFirstNavigationMenu — dropdown navigation bar with shared active
 * pill indicator and smooth animated panel reveal.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstNavigationMenu({ className = '' }) {
  const [open, setOpen] = useState(null);

  return (
    <div
      className={`relative flex h-56 w-full max-w-[360px] flex-col items-center pt-5 ${className}`}
      onMouseLeave={() => setOpen(null)}
    >
      <nav aria-label="Example navigation" className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.28)]">
        {Object.entries(MENUS).map(([key, menu]) => {
          const isOpen = open === key;
          return (
            <button
              key={key}
              type="button"
              aria-expanded={isOpen}
              onMouseEnter={() => setOpen(key)}
              onClick={() => setOpen(isOpen ? null : key)}
              className={`relative inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                isOpen ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isOpen && (
                <motion.span
                  layoutId="tf-nav-menu-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-[var(--sunken)]"
                />
              )}
              <span className="relative z-10">{menu.label}</span>
              <ChevronDown className={`relative z-10 h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          );
        })}
      </nav>

      <AnimatePresence mode="wait">
        {open && (
          <motion.div
            key={open}
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="mt-2.5 grid w-full max-w-[300px] gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[0_18px_40px_-22px_rgba(0,0,0,0.34)]"
          >
            {MENUS[open].items.map((item) => (
              <div key={item.title} className="rounded-xl px-3 py-2 transition-colors hover:bg-[var(--sunken)]">
                <p className="text-[12.5px] font-semibold text-[var(--text-primary)]">{item.title}</p>
                <p className="text-[11px] text-[var(--text-secondary)]">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
