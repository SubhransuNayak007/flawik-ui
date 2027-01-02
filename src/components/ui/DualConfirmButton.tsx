import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Trash2, X } from 'lucide-react';

export default function DualConfirmButton() {
  const [step, setStep] = useState<'idle' | 'confirm' | 'done'>('idle');

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="inline-flex h-11 items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1 shadow-sm">
        <AnimatePresence mode="wait" initial={false}>
          {step === 'idle' && (
            <motion.button
              key="idle"
              type="button"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.14 }}
              onClick={() => setStep('confirm')}
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-semibold text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Clear cache</span>
            </motion.button>
          )}

          {step === 'confirm' && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.14 }}
              className="inline-flex items-center gap-1"
            >
              <span className="px-2.5 text-[12px] font-semibold text-[var(--text-secondary)]">
                Sure?
              </span>
              <button
                type="button"
                aria-label="Confirm clear"
                onClick={() => {
                  setStep('done');
                  window.setTimeout(() => setStep('idle'), 1600);
                }}
                className="inline-flex h-8 items-center gap-1 rounded-full bg-[var(--accent)] px-3 text-[12px] font-semibold text-[var(--accent-contrast)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Yes</span>
              </button>
              <button
                type="button"
                aria-label="Cancel clear"
                onClick={() => setStep('idle')}
                className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)] outline-none hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </motion.div>
          )}

          {step === 'done' && (
            <motion.span
              key="done"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-4 py-1.5 text-[13px] font-semibold text-white"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Cleared</span>
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
