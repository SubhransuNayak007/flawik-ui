import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, LoaderCircle } from 'lucide-react';

/**
 * GlassActionButton — async liquid glass button whose detached arrow droplet
 * merges into the body during loading and resolves into a checkmark.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassActionButton({
  label = 'Brew catnip tea',
  loadingLabel = 'Steeping…',
  doneLabel = 'Ready',
  delayMs = 1100,
  onAction,
  className = '',
}) {
  const [phase, setPhase] = useState('idle'); // idle | loading | done
  const reduceMotion = useReducedMotion();
  const timerRef = useRef(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const trigger = () => {
    if (phase !== 'idle') return;
    setPhase('loading');
    onAction?.();
    timerRef.current = setTimeout(() => {
      setPhase('done');
      timerRef.current = setTimeout(() => setPhase('idle'), 1600);
    }, delayMs);
  };

  const merged = phase !== 'idle';

  return (
    <button
      type="button"
      onClick={trigger}
      className={`group inline-flex cursor-pointer items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent,#007aff)] rounded-full ${className}`}
    >
      <motion.span
        layout
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 30 }}
        className={`inline-flex h-12 items-center gap-2.5 rounded-full border px-5 text-[13.5px] font-semibold backdrop-blur-xl transition-colors ${
          phase === 'done'
            ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
            : 'border-[var(--border-strong)] bg-[var(--surface)]/75 text-[var(--text-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_28px_-14px_rgba(0,0,0,0.4)]'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={phase}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-2"
          >
            {phase === 'loading' && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {phase === 'done' && <Check className="h-4 w-4" aria-hidden="true" />}
            {phase === 'idle' ? label : phase === 'loading' ? loadingLabel : doneLabel}
          </motion.span>
        </AnimatePresence>
      </motion.span>

      <motion.span
        aria-hidden="true"
        animate={{
          width: merged ? 0 : 48,
          marginLeft: merged ? 0 : 8,
          opacity: merged ? 0 : 1,
          scale: merged ? 0.5 : 1,
        }}
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 28 }}
        className="grid h-12 shrink-0 place-items-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/75 text-[var(--text-primary)] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_28px_-14px_rgba(0,0,0,0.4)] group-hover:bg-[var(--elevated)]"
      >
        <ArrowRight className="h-4 w-4" />
      </motion.span>
    </button>
  );
}
