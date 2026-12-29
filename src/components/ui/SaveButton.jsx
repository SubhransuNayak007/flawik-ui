import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, LoaderCircle, Save } from 'lucide-react';

/**
 * SaveButton — stateful save button cycling cleanly through idle, saving,
 * and saved confirmation. Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function SaveButton({ className = '' }) {
  const [state, setState] = useState('idle');
  const reduceMotion = useReducedMotion();
  const timerRef = useRef(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const handleSave = () => {
    if (state !== 'idle') return;
    setState('saving');
    timerRef.current = setTimeout(() => {
      setState('saved');
      timerRef.current = setTimeout(() => setState('idle'), 1600);
    }, 900);
  };

  return (
    <button
      type="button"
      onClick={handleSave}
      className={`inline-flex h-11 min-w-[140px] cursor-pointer items-center justify-center rounded-full border px-5 text-[13.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
        state === 'saved'
          ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
          : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--elevated)]'
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          initial={reduceMotion ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
          transition={{ duration: 0.14 }}
          className="inline-flex items-center gap-2"
        >
          {state === 'idle' && <><Save className="h-4 w-4" aria-hidden="true" /> Save</>}
          {state === 'saving' && <><LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Saving</>}
          {state === 'saved' && <><Check className="h-4 w-4" aria-hidden="true" /> Saved</>}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
