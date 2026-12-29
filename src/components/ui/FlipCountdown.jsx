import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

function FlipUnit({ value, label, reduceMotion }) {
  const padded = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative h-16 w-14 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)] shadow-[0_8px_20px_-14px_rgba(0,0,0,0.3)] sm:h-18 sm:w-16">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            initial={reduceMotion ? false : { rotateX: -75, opacity: 0, y: -6 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { rotateX: 75, opacity: 0, y: 6 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 400 }}
            className="absolute inset-0 grid place-items-center font-mono text-[26px] font-semibold tabular-nums text-[var(--text-primary)] sm:text-[30px]"
          >
            {padded}
          </motion.span>
        </AnimatePresence>
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[var(--border)]" />
      </div>
      <span className="text-[11px] font-medium text-[var(--text-subtle)]">{label}</span>
    </div>
  );
}

/**
 * Split-flap style countdown timer with smooth perspective flip transitions.
 */
export default function FlipCountdown({ initialSeconds = 3725, running = true, className = '' }) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!running) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className={`inline-flex items-start gap-2.5 ${className}`} role="timer" aria-live="off">
      <FlipUnit value={hours} label="Hours" reduceMotion={reduceMotion} />
      <span className="mt-4 font-mono text-[22px] text-[var(--text-subtle)]" aria-hidden="true">:</span>
      <FlipUnit value={minutes} label="Minutes" reduceMotion={reduceMotion} />
      <span className="mt-4 font-mono text-[22px] text-[var(--text-subtle)]" aria-hidden="true">:</span>
      <FlipUnit value={seconds} label="Seconds" reduceMotion={reduceMotion} />
    </div>
  );
}
