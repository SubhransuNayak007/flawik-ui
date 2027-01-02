import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export interface BubbleMenuItem {
  label: string;
  rotate: number;
}

export interface BubbleClusterMenuProps {
  items?: BubbleMenuItem[];
  onSelect?: (label: string) => void;
  className?: string;
}

const DEFAULT_ITEMS: BubbleMenuItem[] = [
  { label: 'Home', rotate: -4 },
  { label: 'Components', rotate: 3 },
  { label: 'Cats', rotate: -2 },
  { label: 'Shaders', rotate: 4 },
  { label: 'Changelog', rotate: -3 },
];

export default function BubbleClusterMenu({
  items = DEFAULT_ITEMS,
  onSelect,
  className = '',
}: BubbleClusterMenuProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('Components');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className={`relative flex min-h-[240px] w-full max-w-xl flex-col items-center justify-center gap-6 px-4 ${className}`}>
      <div className="flex w-full items-center justify-between rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 shadow-sm">
        <span className="text-[14px] font-semibold text-[var(--text-primary)]">Flawik</span>
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-contrast)] outline-none transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>

      <div className="flex min-h-[120px] flex-wrap items-center justify-center gap-3">
        <AnimatePresence>
          {open &&
            items.map((item, i) => {
              const selected = active === item.label;
              return (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ opacity: 0, scale: 0.55, y: -12, rotate: item.rotate * 2 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: item.rotate }}
                  exit={{ opacity: 0, scale: 0.7, y: 8 }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 22,
                    delay: i * 0.045,
                  }}
                  whileHover={{ scale: 1.07, rotate: 0 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    setActive(item.label);
                    onSelect?.(item.label);
                    setOpen(false);
                  }}
                  className={`rounded-full border px-5 py-2.5 text-[14px] font-semibold shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                    selected
                      ? 'border-[var(--component-accent-fill,#0071eb)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                      : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </motion.button>
              );
            })}
        </AnimatePresence>
        {!open && (
          <p className="text-[13px] text-[var(--text-secondary)]">
            Press the menu icon to spring out links. Current: <span className="font-semibold text-[var(--text-primary)]">{active}</span>
          </p>
        )}
      </div>
    </div>
  );
}
