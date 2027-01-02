import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Check, LoaderCircle } from 'lucide-react';

/**
 * KokonutPromiseToast — async promise toast with counted progress, success, and error states.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutPromiseToast({ className = '' }) {
  const [state, setState] = useState('idle');
  const [done, setDone] = useState(0);
  const total = 12;
  const timerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => () => clearInterval(timerRef.current), []);

  const run = (shouldFail) => {
    clearInterval(timerRef.current);
    setState('loading');
    setDone(0);
    let count = 0;
    timerRef.current = setInterval(() => {
      count += 2;
      setDone(Math.min(total, count));
      if (count >= total) {
        clearInterval(timerRef.current);
        setState(shouldFail ? 'error' : 'success');
      }
    }, 180);
  };

  return (
    <div className={`flex w-full max-w-[340px] flex-col items-center gap-3 ${className}`}>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => run(false)}
          className="h-8 cursor-pointer rounded-lg bg-[var(--accent)] px-3 text-[12px] font-semibold text-[var(--accent-contrast)]"
        >
          Sync folios
        </button>
        <button
          type="button"
          onClick={() => run(true)}
          className="h-8 cursor-pointer rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-[12px] font-semibold text-[var(--text-primary)]"
        >
          Simulate error
        </button>
      </div>

      <AnimatePresence mode="wait">
        {state !== 'idle' && (
          <motion.div
            key={state}
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 6 }}
            className="relative w-full overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3 shadow-md"
          >
            <div className="flex items-center gap-2.5">
              {state === 'loading' && <LoaderCircle className="h-4 w-4 animate-spin text-[var(--component-accent,#007aff)]" aria-hidden="true" />}
              {state === 'success' && <Check className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />}
              {state === 'error' && <AlertCircle className="h-4 w-4 text-[var(--text-primary)]" aria-hidden="true" />}
              <div className="min-w-0 flex-1">
                <div className="text-[12px] font-semibold text-[var(--text-primary)]">
                  {state === 'loading'
                    ? `Cataloging ${done} of ${total} folios`
                    : state === 'success'
                      ? 'All 12 folios archived'
                      : 'Shelf lock prevented sync'}
                </div>
                <div className="text-[11px] text-[var(--text-subtle)]">
                  {state === 'loading'
                    ? 'Verifying spine tags'
                    : state === 'success'
                      ? 'Reading room index updated'
                      : 'Retry when the desk is clear'}
                </div>
              </div>
            </div>
            {state === 'loading' && (
              <motion.div
                className="mt-2 h-1 w-full origin-left rounded-full bg-[var(--component-accent,#007aff)]"
                animate={{ scaleX: done / total }}
                transition={{ duration: 0.15 }}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
