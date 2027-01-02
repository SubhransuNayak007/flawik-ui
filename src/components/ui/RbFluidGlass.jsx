import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbFluidGlass({
  title = 'Glass Lens',
  subtitle = 'Drag or hover over the library notes',
  className = '',
}) {
  const reduced = useReducedMotion();
  const stageRef = useRef(null);
  const [pos, setPos] = useState({ x: 140, y: 78 });

  const handleMove = (e) => {
    if (reduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handleMove}
      className={`relative flex h-[200px] w-full max-w-[440px] items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--sunken)] p-6 ${className}`}
    >
      <div className="text-center select-none">
        <p className="text-[22px] font-semibold tracking-tight text-[var(--text-primary)]">
          Flawik Cat Index
        </p>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">{subtitle}</p>
      </div>

      <motion.div
        aria-hidden="true"
        animate={{ x: pos.x - 56, y: pos.y - 36 }}
        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 24 }}
        className="pointer-events-none absolute top-0 left-0 flex h-[72px] w-[112px] items-center justify-center rounded-full border border-white/40 bg-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.12)] backdrop-blur-md"
      >
        <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
          {title}
        </span>
      </motion.div>
    </div>
  );
}
