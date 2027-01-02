import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';

export default function FluidCounterVessel() {
  const [value, setValue] = useState(24);
  const [dir, setDir] = useState(1);

  const change = (delta: number) => {
    setDir(delta >= 0 ? 1 : -1);
    setValue((v) => Math.max(0, Math.min(99, v + delta)));
  };

  return (
    <div className="inline-flex items-center gap-4 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 shadow-sm">
      <button
        type="button"
        aria-label="Decrease count"
        onClick={() => change(-1)}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--text-primary)] outline-none transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="relative flex h-11 w-16 items-center justify-center overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: dir * 26, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: dir * -26, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 460, damping: 30 }}
            className="text-[28px] font-semibold leading-none tracking-[-0.03em] text-[var(--text-primary)]"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>

      <button
        type="button"
        aria-label="Increase count"
        onClick={() => change(1)}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white outline-none transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
