import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, RotateCcw, Send } from 'lucide-react';

const SEED = [
  { id: 1, text: 'Summarize sunlit shelf logs' },
  { id: 2, text: 'Check treat inventory count' },
  { id: 3, text: 'Format reading guide markdown' },
];

/**
 * KokonutAiMessageQueue — interactive prompt queue letting users promote,
 * dispatch, or restore pending agent messages.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiMessageQueue({ className = '' }) {
  const [queue, setQueue] = useState(SEED);

  const promote = (idx) => {
    if (idx === 0) return;
    setQueue((prev) => {
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.unshift(item);
      return next;
    });
  };

  const dispatchNext = () => setQueue((prev) => prev.slice(1));

  return (
    <div className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[12.5px] font-semibold text-[var(--text-primary)] tabular-nums">
          Queue ({queue.length})
        </span>
        {queue.length ? (
          <button
            type="button"
            onClick={dispatchNext}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3 py-1 text-[11px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <Send className="h-3 w-3" aria-hidden="true" />
            Send next
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setQueue(SEED)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--sunken)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Refill
          </button>
        )}
      </div>

      <div className="space-y-1.5">
        <AnimatePresence initial={false}>
          {queue.length ? queue.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 18 }}
              className="flex items-center justify-between gap-2 rounded-xl bg-[var(--sunken)] px-3 py-2"
            >
              <span className="truncate text-[12px] font-semibold text-[var(--text-primary)]">{item.text}</span>
              {idx > 0 && (
                <button
                  type="button"
                  onClick={() => promote(idx)}
                  aria-label="Move to front"
                  className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--component-accent,#007aff)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                >
                  <ArrowUp className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </motion.div>
          )) : (
            <p className="py-4 text-center text-[12px] text-[var(--text-subtle)]">All queued prompts dispatched.</p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
