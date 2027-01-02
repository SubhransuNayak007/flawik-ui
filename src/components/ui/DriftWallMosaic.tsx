import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ROW_A = ['Buttons', 'Cards', 'Cats', 'Focus', 'Shaders', 'Tokens'];
const ROW_B = ['Typography', 'Docks', 'Panels', 'Lists', 'Hooks', 'Charts'];

export default function DriftWallMosaic() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex w-full max-w-xl flex-col gap-3 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--elevated)] py-6"
    >
      {[ROW_A, ROW_B].map((row, rowIdx) => (
        <motion.div
          key={rowIdx}
          animate={
            paused
              ? undefined
              : { x: rowIdx === 0 ? ['0%', '-50%'] : ['-50%', '0%'] }
          }
          transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
          className="flex w-max gap-3 px-3"
        >
          {[...row, ...row].map((label, i) => (
            <div
              key={`${label}-${i}`}
              className="flex h-16 w-36 shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[13px] font-semibold text-[var(--text-primary)] shadow-sm"
            >
              {label}
            </div>
          ))}
        </motion.div>
      ))}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[var(--elevated)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[var(--elevated)] to-transparent" />
    </div>
  );
}
