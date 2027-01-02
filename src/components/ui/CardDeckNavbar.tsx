import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export interface CardDeckNavSection {
  title: string;
  items: string[];
}

export interface CardDeckNavbarProps {
  sections?: CardDeckNavSection[];
  className?: string;
}

const DEFAULT_SECTIONS: CardDeckNavSection[] = [
  { title: 'Primitives', items: ['Buttons', 'Toggles', 'Search'] },
  { title: 'Motion', items: ['Text Pressure', 'Focus Reticle', 'Click Sparks'] },
  { title: 'Cat Notes', items: ['Nap Timer', 'Shelf Log', 'Window Index'] },
];

export default function CardDeckNavbar({
  sections = DEFAULT_SECTIONS,
  className = '',
}: CardDeckNavbarProps) {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState('Buttons');

  return (
    <div className={`w-full max-w-2xl ${className}`}>
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? 'Collapse navigation cards' : 'Expand navigation cards'}
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>

          <span className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
            Flawik
          </span>

          <span className="rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3 py-1 text-[12px] font-semibold text-white">
            {picked}
          </span>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="grid grid-cols-1 gap-2.5 border-t border-[var(--border)] p-3 sm:grid-cols-3"
            >
              {sections.map((section, idx) => (
                <div
                  key={section.title}
                  className={`flex flex-col justify-between rounded-xl p-3.5 ${
                    idx === 2
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'bg-[var(--sunken)] text-[var(--text-primary)]'
                  }`}
                >
                  <p className="mb-3 text-[13px] font-semibold">{section.title}</p>
                  <div className="flex flex-col gap-1">
                    {section.items.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setPicked(item);
                          setOpen(false);
                        }}
                        className="inline-flex items-center justify-between rounded-md py-0.5 text-left text-[12px] opacity-85 outline-none transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                      >
                        <span>{item}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
