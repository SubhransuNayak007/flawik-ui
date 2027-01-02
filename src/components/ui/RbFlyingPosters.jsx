import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_POSTERS = [
  { id: 'miso', title: 'Miso', subtitle: 'Tabby Archivist', issue: 'No. 01' },
  { id: 'biscuit', title: 'Biscuit', subtitle: 'Sunbeam Inspector', issue: 'No. 02' },
  { id: 'nori', title: 'Nori', subtitle: 'Box Cartographer', issue: 'No. 03' },
];

export default function RbFlyingPosters({ posters = DEFAULT_POSTERS, className = '' }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(1);

  return (
    <div
      className={`relative flex h-[230px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--sunken)] p-4 ${className}`}
      style={{ perspective: 900 }}
    >
      <div className="relative flex items-center justify-center gap-3">
        {posters.map((p, i) => {
          const offset = i - active;
          const isCenter = offset === 0;
          return (
            <motion.button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              animate={
                reduced
                  ? { scale: isCenter ? 1.04 : 0.94 }
                  : {
                      rotateY: offset * -18,
                      y: Math.abs(offset) * 10,
                      scale: isCenter ? 1.06 : 0.9,
                      zIndex: isCenter ? 10 : 1,
                    }
              }
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className={`flex h-[165px] w-[124px] cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                isCenter
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)]'
                  : 'border-[var(--border)] bg-[var(--elevated)]'
              }`}
            >
              <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
                {p.issue}
              </span>
              <div>
                <p className="text-[16px] font-semibold text-[var(--text-primary)]">{p.title}</p>
                <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{p.subtitle}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
