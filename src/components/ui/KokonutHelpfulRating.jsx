import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThumbsDown, ThumbsUp } from 'lucide-react';

const REASONS = ['Too brief', 'Unclear step', 'Missing example'];

/**
 * KokonutHelpfulRating — thumbs feedback prompt smoothly expanding
 * quick reason chips when marked not helpful.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutHelpfulRating({ className = '' }) {
  const [vote, setVote] = useState(null);
  const [reason, setReason] = useState('');

  return (
    <div className={`w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">
          {vote === 'up' ? 'Glad that helped' : vote === 'down' ? 'What missed the mark?' : 'Was this guide helpful?'}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            aria-label="Helpful"
            aria-pressed={vote === 'up'}
            onClick={() => { setVote('up'); setReason(''); }}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              vote === 'up' ? 'border-transparent bg-[var(--component-accent-fill,#0071eb)] text-white' : 'border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Not helpful"
            aria-pressed={vote === 'down'}
            onClick={() => setVote('down')}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              vote === 'down' ? 'border-transparent bg-[var(--accent)] text-[var(--accent-contrast)]' : 'border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {vote === 'down' && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3"
          >
            {REASONS.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={reason === r}
                onClick={() => setReason(r)}
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                  reason === r ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
                }`}
              >
                {r}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
