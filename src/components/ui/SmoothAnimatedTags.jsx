import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';

const SUGGESTED = ['Motion', 'Canvas', 'SVG', 'Tokens', 'Glass', 'Charts'];
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothAnimatedTags — interactive tag manager animating active chip additions
 * and removals with Framer Motion spring transitions.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothAnimatedTags({ className = '' }) {
  const [selected, setSelected] = useState(['Motion', 'Canvas']);

  const toggle = (tag) => {
    setSelected((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  return (
    <div className={`w-full max-w-[380px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <p className="text-[13px] font-semibold text-[var(--text-primary)]">Active tags ({selected.length})</p>
      <div className="mt-2.5 flex min-h-[42px] flex-wrap gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-2">
        <AnimatePresence mode="popLayout">
          {selected.map((tag) => (
            <motion.button
              key={tag}
              layout
              type="button"
              onClick={() => toggle(tag)}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.1 } }}
              className={`inline-flex items-center gap-1 rounded-full bg-[var(--component-accent-fill)] px-2.5 py-1 text-[11px] font-semibold text-white ${FOCUS}`}
            >
              {tag}
              <X className="h-3 w-3" />
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <p className="mt-3 text-[11px] text-[var(--text-secondary)]">Tap to add</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {SUGGESTED.filter((t) => !selected.includes(t)).map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => toggle(tag)}
            className={`inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--component-accent)] ${FOCUS}`}
          >
            <Plus className="h-3 w-3 text-[var(--component-accent)]" />
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
