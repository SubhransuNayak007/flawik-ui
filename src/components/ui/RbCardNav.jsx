import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const DEFAULT_SECTIONS = [
  { id: 'library', label: 'Library', items: ['Text Effects', 'Motion Cards', 'Shader Stages'] },
  { id: 'cats', label: 'Cats', items: ['Miso', 'Biscuit', 'Nori'] },
  { id: 'docs', label: 'Docs', items: ['Tokens', 'Recipes', 'Accessibility'] },
];

export default function RbCardNav({ sections = DEFAULT_SECTIONS, className = '' }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState('Text Effects');

  return (
    <div className={`w-full max-w-[480px] rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-3 ${className}`}>
      <div className="flex items-center justify-between px-2 py-1">
        <span className="text-[14px] font-semibold text-[var(--text-primary)]">Flawik</span>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3 py-1 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          {open ? 'Collapse' : 'Expand'}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-3 grid grid-cols-3 gap-2"
          >
            {sections.map((sec) => (
              <div
                key={sec.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-3"
              >
                <p className="text-[11px] font-semibold text-[var(--text-subtle)]">{sec.label}</p>
                <div className="mt-2 flex flex-col gap-1">
                  {sec.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSelected(item)}
                      className={`cursor-pointer rounded-lg px-2 py-1 text-left text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                        selected === item
                          ? 'bg-[var(--surface)] font-semibold text-[var(--component-accent,#007aff)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--surface)]'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
