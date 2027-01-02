import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, Check, LoaderCircle, Sparkles } from 'lucide-react';

const PARTICLE_OFFSETS = Array.from({ length: 14 }, (_, i) => {
  const angle = -Math.PI / 2 + ((i - 6.5) / 6.5) * 1.15;
  const dist = 28 + (i % 3) * 14;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 6,
    rotate: (i % 2 === 0 ? 1 : -1) * (35 + i * 12),
    chip: i % 3 === 0,
  };
});

/**
 * KokonutParticleButton — async status button with spinner, check draw, error shake, and particle burst.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutParticleButton({
  children = 'Save bookmark',
  pendingLabel = 'Saving',
  successLabel = 'Saved',
  errorLabel = 'Failed',
  onClick,
  onSuccess,
  onError,
  status: statusProp,
  successDuration = 1600,
  errorDuration = 2200,
  particles = true,
  className = '',
  ...props
}) {
  const [internalStatus, setInternalStatus] = useState('idle');
  const [burstKey, setBurstKey] = useState(0);
  const status = statusProp ?? internalStatus;
  const timerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const triggerReset = (delay) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (statusProp === undefined) setInternalStatus('idle');
    }, delay);
  };

  const handleClick = async (e) => {
    if (status === 'pending') return;
    try {
      const result = onClick ? onClick(e) : new Promise((r) => setTimeout(r, 550));
      if (result && typeof result.then === 'function') {
        if (statusProp === undefined) setInternalStatus('pending');
        await result;
      }
      if (statusProp === undefined) setInternalStatus('success');
      if (particles) setBurstKey((k) => k + 1);
      onSuccess?.();
      triggerReset(successDuration);
    } catch (err) {
      if (statusProp === undefined) setInternalStatus('error');
      onError?.(err);
      triggerReset(errorDuration);
    }
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      {particles && burstKey > 0 && status === 'success' && !reduceMotion && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          {PARTICLE_OFFSETS.map((p) => (
            <motion.span
              key={`${burstKey}-${p.id}`}
              initial={{ opacity: 1, x: 0, y: 0, scale: 0.9, rotate: 0 }}
              animate={{ opacity: 0, x: p.x, y: p.y + 12, scale: 0.4, rotate: p.rotate }}
              transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
              className={`absolute bg-[var(--component-accent,#007aff)] ${
                p.chip ? 'h-1.5 w-2.5 rounded-[2px]' : 'h-1.5 w-1.5 rounded-full'
              }`}
            />
          ))}
        </div>
      )}

      <motion.button
        type="button"
        layout={!reduceMotion}
        onClick={handleClick}
        disabled={status === 'pending'}
        animate={
          status === 'error' && !reduceMotion
            ? { x: [0, -5, 5, -3, 3, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.3 }}
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        className={`relative inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
          status === 'success'
            ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
            : status === 'error'
              ? 'border border-[var(--border-strong)] bg-[var(--sunken)] text-[var(--text-primary)]'
              : 'bg-[var(--accent)] text-[var(--accent-contrast)] hover:opacity-90'
        } ${className}`}
        {...props}
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === 'pending' && (
            <motion.span
              key="pending"
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center gap-2"
            >
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{pendingLabel}</span>
            </motion.span>
          )}
          {status === 'success' && (
            <motion.span
              key="success"
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center gap-2"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>{successLabel}</span>
            </motion.span>
          )}
          {status === 'error' && (
            <motion.span
              key="error"
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center gap-2"
            >
              <AlertCircle className="h-4 w-4" aria-hidden="true" />
              <span>{errorLabel}</span>
            </motion.span>
          )}
          {status === 'idle' && (
            <motion.span
              key="idle"
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center gap-2"
            >
              <span>{children}</span>
              <Sparkles className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
