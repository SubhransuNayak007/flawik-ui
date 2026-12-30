import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

const WORDS = ['Quiet', 'sunlit', 'benches', 'for', 'curious', 'cats'];

/**
 * MagicTextAnimate — staggered word entrance supporting blur-up,
 * slide-up, and scale-pop modes with instant replay.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicTextAnimate({ className = '' }) {
  const [mode, setMode] = useState('blur');
  const [run, setRun] = useState(0);

  const initial =
    mode === 'blur'
      ? { opacity: 0, y: 12, filter: 'blur(8px)' }
      : mode === 'slide'
        ? { opacity: 0, y: 20 }
        : { opacity: 0, scale: 0.72 };

  return (
    <div className={`flex w-full max-w-[340px] flex-col items-center gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center ${className}`}>
      <p key={`${mode}-${run}`} className="flex min-h-[60px] flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[22px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
        {WORDS.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            initial={initial}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            transition={{ delay: i * 0.06, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className={i === WORDS.length - 1 ? 'text-[var(--component-accent,#007aff)]' : ''}
          >
            {word}
          </motion.span>
        ))}
      </p>

      <div className="flex items-center gap-1.5">
        {['blur', 'slide', 'scale'].map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => {
              setMode(m);
              setRun((n) => n + 1);
            }}
            className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              mode === m ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {m}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setRun((n) => n + 1)}
          aria-label="Replay text animation"
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--text-primary)] transition-colors hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
