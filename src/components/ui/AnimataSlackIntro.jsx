import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function Circle({
  height = 'h-8 md:h-12',
  width = 'w-8 md:w-12',
  tone = 'bg-[var(--sunken)]',
  borderRadius = 'rounded-full',
}) {
  return <div className={cn(height, width, borderRadius, tone)} />;
}

function Cylinder({
  text,
  height = 'h-8 md:h-12',
  width = 'w-20 md:w-36',
  tone = 'bg-[var(--surface)]',
}) {
  return (
    <div
      className={cn(
        'relative flex items-center justify-center rounded-full px-4',
        height,
        width,
        tone,
      )}
    >
      {text ? (
        <span className="truncate text-sm font-semibold text-[var(--text-primary)] md:text-xl">
          {text}
        </span>
      ) : null}
    </div>
  );
}

/**
 * AnimataSlackIntro — multi-row geometric pill & circle intro sequence.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSlackIntro({ animateOut = false }) {
  const [animationEnd, setAnimationEnd] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!animateOut) return undefined;
    const timer = setTimeout(() => setAnimationEnd(true), 3000);
    return () => clearTimeout(timer);
  }, [animateOut]);

  const rowMotion = (dir) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, x: dir * 60 },
          animate: animationEnd ? { opacity: 0, x: -dir * 60 } : { opacity: 1, x: 0 },
          transition: { duration: 0.65, ease: 'easeOut' },
        };

  return (
    <div className="flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--text-primary)] py-6 md:gap-3">
      <motion.div {...rowMotion(1)} className="flex items-center gap-2">
        <Circle tone="bg-[var(--component-accent)]" borderRadius="rounded-t-full rounded-bl-full" />
        <Circle tone="bg-white/25" />
        <Cylinder tone="bg-white/15" />
        <Cylinder tone="bg-[var(--component-accent)]" width="w-28 md:w-44" />
      </motion.div>

      <motion.div {...rowMotion(-1)} className="flex items-center gap-2">
        <Circle tone="bg-white/25" />
        <Cylinder text="Introducing" width="w-36 md:w-56" />
        <Circle tone="bg-[var(--component-accent)]" borderRadius="rounded-t-full rounded-bl-full" />
        <Cylinder tone="bg-white/15" />
      </motion.div>

      <motion.div {...rowMotion(1)} className="flex items-center gap-2">
        <Cylinder tone="bg-white/15" width="w-16 md:w-24" />
        <Circle tone="bg-[var(--component-accent)]" borderRadius="rounded-t-full rounded-br-full" />
        <Cylinder text="the new" width="w-36 md:w-64" />
        <Circle tone="bg-white/25" />
      </motion.div>

      <motion.div {...rowMotion(-1)} className="flex items-center gap-2">
        <Circle tone="bg-white/25" />
        <Cylinder text="Reading Room" width="w-48 md:w-72" />
        <Circle tone="bg-[var(--component-accent)]" borderRadius="rounded-t-full rounded-br-full" />
      </motion.div>

      <motion.div {...rowMotion(1)} className="flex items-center gap-2">
        <Cylinder tone="bg-white/15" />
        <Cylinder tone="bg-[var(--component-accent)]" width="w-28 md:w-48" />
        <Circle tone="bg-white/25" />
      </motion.div>
    </div>
  );
}
