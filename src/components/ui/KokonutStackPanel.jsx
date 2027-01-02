import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

const DEFAULT_PAGES = {
  root: {
    title: 'Reading Room',
    rows: [
      { id: 'lighting', label: 'Desk Lamps', detail: 'Warm', to: 'lighting' },
      { id: 'cats', label: 'Resident Cats', detail: '3 awake', to: 'cats' },
      { id: 'quiet', label: 'Acoustic Mode', detail: 'Strict' },
    ],
  },
  lighting: {
    title: 'Desk Lamps',
    rows: [
      { id: 'warm', label: 'Warm Lantern (2700K)', selected: true },
      { id: 'neutral', label: 'Daylight (4000K)', selected: false },
      { id: 'dim', label: 'Dusk Dimmer', selected: false },
    ],
  },
  cats: {
    title: 'Resident Cats',
    rows: [
      { id: 'milo', label: 'Milo', detail: 'East Window' },
      { id: 'luna', label: 'Luna', detail: 'Botany Shelf' },
      { id: 'fig', label: 'Figaro', detail: 'Mezzanine' },
    ],
  },
};

/**
 * KokonutStackPanel — drill-down nested settings panel with sliding push/pop transitions.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutStackPanel({ pages = DEFAULT_PAGES, root = 'root', className = '' }) {
  const [stack, setStack] = useState([root]);
  const [dir, setDir] = useState(1);
  const [checked, setChecked] = useState('warm');
  const reduceMotion = useReducedMotion();

  const currentId = stack[stack.length - 1];
  const page = pages[currentId] || pages[root];

  const push = (to) => {
    if (!pages[to]) return;
    setDir(1);
    setStack((s) => [...s, to]);
  };

  const pop = () => {
    if (stack.length <= 1) return;
    setDir(-1);
    setStack((s) => s.slice(0, -1));
  };

  return (
    <div className={`w-full max-w-[320px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      <div className="flex h-11 items-center gap-2 border-b border-[var(--border)] px-3">
        {stack.length > 1 && (
          <button
            type="button"
            onClick={pop}
            aria-label="Back"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">{page?.title}</span>
      </div>

      <div className="relative overflow-hidden p-2">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentId}
            initial={reduceMotion ? false : { x: dir * 24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { x: -dir * 24, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-1"
          >
            {page?.rows.map((row) => {
              const isCheckable = row.selected !== undefined;
              const isChecked = isCheckable && checked === row.id;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => {
                    if (row.to) push(row.to);
                    else if (isCheckable) setChecked(row.id);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-[13px] text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                >
                  <span className="font-medium">{row.label}</span>
                  <span className="flex items-center gap-1.5 text-[12px] text-[var(--text-subtle)]">
                    {row.detail && <span>{row.detail}</span>}
                    {row.to && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    {isChecked && <Check className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
