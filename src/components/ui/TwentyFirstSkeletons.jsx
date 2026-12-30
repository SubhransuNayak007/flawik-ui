import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * TwentyFirstSkeletons — shimmering card skeleton placeholders toggling
 * cleanly against the resolved live library card.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstSkeletons({ className = '' }) {
  const [loading, setLoading] = useState(true);

  return (
    <div className={`w-full max-w-[310px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[12px] font-semibold text-[var(--text-secondary)]">
          {loading ? 'Loading card...' : 'Loaded card'}
        </span>
        <button
          type="button"
          onClick={() => setLoading((v) => !v)}
          className="cursor-pointer rounded-full bg-[var(--sunken)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {loading ? 'Show content' : 'Show skeleton'}
        </button>
      </div>

      {loading ? (
        <div className="space-y-3" aria-hidden="true">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="h-10 w-10 rounded-full bg-[var(--sunken)]"
            />
            <div className="flex-1 space-y-2">
              <motion.div
                animate={{ opacity: [0.45, 0.9, 0.45] }}
                transition={{ duration: 1.4, repeat: Infinity, delay: 0.1 }}
                className="h-3 w-3/4 rounded-full bg-[var(--sunken)]"
              />
              <motion.div
                animate={{ opacity: [0.45, 0.9, 0.45] }}
                transition={{ duration: 1.4, repeat: Infinity, delay: 0.2 }}
                className="h-2.5 w-1/2 rounded-full bg-[var(--sunken)]"
              />
            </div>
          </div>
          <motion.div
            animate={{ opacity: [0.45, 0.9, 0.45] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: 0.25 }}
            className="h-12 w-full rounded-xl bg-[var(--sunken)]"
          />
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-[13px] font-semibold text-white">
              M
            </div>
            <div>
              <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">Miso Reading Note</p>
              <p className="text-[11.5px] text-[var(--text-secondary)]">Updated just now</p>
            </div>
          </div>
          <p className="rounded-xl bg-[var(--sunken)] p-3 text-[12px] leading-relaxed text-[var(--text-secondary)]">
            Afternoon sun reaches the third bookshelf by 14:15.
          </p>
        </div>
      )}
    </div>
  );
}
