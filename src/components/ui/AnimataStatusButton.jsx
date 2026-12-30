import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, LoaderCircle } from 'lucide-react';

/**
 * AnimataStatusButton — stateful action pill cycling cleanly from
 * idle through saving spinner to saved checkmark confirmation.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataStatusButton({ className = '' }) {
  const [status, setStatus] = useState('idle');
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const trigger = () => {
    if (status !== 'idle') return;
    setStatus('loading');
    timers.current.push(
      setTimeout(() => setStatus('success'), 950),
      setTimeout(() => setStatus('idle'), 2600),
    );
  };

  return (
    <button
      type="button"
      onClick={trigger}
      disabled={status !== 'idle'}
      className={`inline-flex h-11 min-w-[164px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
        status === 'success'
          ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
          : 'bg-[var(--component-accent-fill,#0071eb)] text-white'
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === 'idle' && (
          <motion.span key="idle" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}>
            Save note
          </motion.span>
        )}
        {status === 'loading' && (
          <motion.span key="load" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-1.5">
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            Saving...
          </motion.span>
        )}
        {status === 'success' && (
          <motion.span key="ok" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-1.5">
            <Check className="h-4 w-4" aria-hidden="true" />
            Saved
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
