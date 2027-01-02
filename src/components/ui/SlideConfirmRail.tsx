import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronRight } from 'lucide-react';

export default function SlideConfirmRail() {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-3">
      <div className="relative flex h-12 w-full items-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--sunken)] p-1">
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-[13px] font-semibold text-[var(--text-secondary)]">
          {confirmed ? 'Published to shelf' : 'Slide to confirm'}
        </span>

        <motion.button
          type="button"
          aria-label={confirmed ? 'Reset slide confirmation' : 'Drag right to confirm'}
          drag={confirmed ? false : 'x'}
          dragConstraints={{ left: 0, right: 232 }}
          dragElastic={0.04}
          onDragEnd={(_, info) => {
            if (info.offset.x > 165) setConfirmed(true);
          }}
          onClick={() => setConfirmed((v) => !v)}
          animate={{ x: confirmed ? 232 : 0 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className={`relative z-10 flex h-10 w-10 cursor-grab items-center justify-center rounded-full shadow-md outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
            confirmed
              ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
              : 'bg-[var(--accent)] text-[var(--accent-contrast)]'
          }`}
        >
          {confirmed ? <Check className="h-4 w-4" aria-hidden="true" /> : <ChevronRight className="h-4 w-4" aria-hidden="true" />}
        </motion.button>
      </div>
      {confirmed && (
        <button
          type="button"
          onClick={() => setConfirmed(false)}
          className="text-[12px] font-semibold text-[var(--component-accent,#007aff)] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          Reset slider
        </button>
      )}
    </div>
  );
}
