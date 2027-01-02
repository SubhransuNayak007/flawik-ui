import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbTargetCursor({
  targets = ['Miso', 'Biscuit', 'Nori', 'Tuna'],
  className = '',
}) {
  const reduced = useReducedMotion();
  const stageRef = useRef(null);
  const [box, setBox] = useState(null);

  const lockOn = (el) => {
    if (!stageRef.current || !el) return;
    const sRect = stageRef.current.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    setBox({
      x: eRect.left - sRect.left - 6,
      y: eRect.top - sRect.top - 6,
      w: eRect.width + 12,
      h: eRect.height + 12,
    });
  };

  return (
    <div
      ref={stageRef}
      onMouseLeave={() => setBox(null)}
      className={`relative flex min-h-[168px] w-full flex-wrap items-center justify-center gap-4 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
    >
      {targets.map((label) => (
        <button
          key={label}
          type="button"
          onMouseEnter={(e) => lockOn(e.currentTarget)}
          onFocus={(e) => lockOn(e.currentTarget)}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          {label}
        </button>
      ))}

      {box && (
        <motion.div
          aria-hidden="true"
          animate={{
            x: box.x,
            y: box.y,
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
          }}
          initial={{ opacity: 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : { type: 'spring', stiffness: 360, damping: 28 }
          }
          className="pointer-events-none absolute top-0 left-0 rounded-2xl border-2 border-[var(--component-accent,#007aff)]"
          style={{ width: box.w, height: box.h }}
        />
      )}
    </div>
  );
}
