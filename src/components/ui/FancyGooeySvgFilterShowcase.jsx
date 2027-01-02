import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import FancyGooeySvgFilter from './FancyGooeySvgFilter';

export default function FancyGooeySvgFilterShowcase() {
  const filterId = useId();
  const [merged, setMerged] = useState(false);
  const [strength, setStrength] = useState(10);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="relative flex h-[200px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <FancyGooeySvgFilter id={filterId} strength={strength} />
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ filter: `url(#${filterId})` }}
        >
          <motion.div
            className="h-14 w-14 rounded-full bg-[var(--text-primary)]"
            animate={{ x: merged ? -16 : -44 }}
            transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 20 }}
          />
          <motion.div
            className="h-14 w-14 rounded-full bg-[var(--text-primary)]"
            animate={{ x: merged ? 16 : 44 }}
            transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 20 }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setMerged((m) => !m)}
          className="cursor-pointer rounded-xl bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] focus-visible:outline-offset-2"
        >
          {merged ? 'Separate blobs' : 'Merge blobs'}
        </button>

        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {[6, 10, 14].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setStrength(val)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                strength === val
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Blur {val}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
