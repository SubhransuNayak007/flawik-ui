import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, X } from 'lucide-react';

interface ToastItem {
  id: number;
  label: string;
}

export default function UndoToastStack() {
  const [toasts, setToasts] = useState<ToastItem[]>([
    { id: 1, label: 'Archived cat nap draft' },
  ]);

  const pushToast = () => {
    setToasts((prev) =>
      [{ id: Date.now(), label: 'Removed old showcase copy' }, ...prev].slice(0, 3)
    );
  };

  const dismiss = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <button
        type="button"
        onClick={pushToast}
        className="rounded-full bg-[var(--accent)] px-4 py-2 text-[13px] font-semibold text-[var(--accent-contrast)] outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        Trigger undo toast
      </button>

      <div className="flex w-full flex-col gap-2" aria-live="polite">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--neutral-950,#0a0a0a)] px-4 py-2.5 text-[13px] text-white shadow-lg"
            >
              <span className="truncate font-semibold">{t.label}</span>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => dismiss(t.id)}
                  className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-[var(--component-accent,#4da3ff)] outline-none hover:bg-white/25 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#4da3ff)]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Undo
                </button>
                <button
                  type="button"
                  aria-label="Dismiss toast"
                  onClick={() => dismiss(t.id)}
                  className="rounded-full p-1 text-white/60 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#4da3ff)]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
