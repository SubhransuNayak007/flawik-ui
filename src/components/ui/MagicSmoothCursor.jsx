import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * MagicSmoothCursor — damped spring pointer indicator gliding inside a bounded preview pad.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicSmoothCursor() {
  const [inside, setInside] = useState(false);
  const rectRef = useRef(null);
  const rawX = useMotionValue(120);
  const rawY = useMotionValue(70);
  const x = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  return (
    <div
      onPointerEnter={(e) => {
        rectRef.current = e.currentTarget.getBoundingClientRect();
      }}
      onPointerMove={(e) => {
        const r = rectRef.current || e.currentTarget.getBoundingClientRect();
        rectRef.current = r;
        rawX.set(e.clientX - r.left);
        rawY.set(e.clientY - r.top);
        setInside(true);
      }}
      onPointerLeave={() => {
        rectRef.current = null;
        setInside(false);
      }}
      className="relative flex h-40 w-[300px] cursor-none items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]"
    >
      <span className="text-[13px] text-[var(--text-secondary)]">Glide pointer inside</span>
      {inside && (
        <motion.span
          aria-hidden="true"
          style={{ x, y, left: -10, top: -10 }}
          className="pointer-events-none absolute h-5 w-5 rounded-full border-2 border-[var(--component-accent)] bg-[var(--component-accent)]/25"
        />
      )}
    </div>
  );
}
