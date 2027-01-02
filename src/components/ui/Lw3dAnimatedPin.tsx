// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
export function Lw3dAnimatedPin() {
  const [hovered, setHovered] = useState(false);
  return (
    <div className="relative flex h-[220px] w-full items-center justify-center" style={{ perspective: '900px' }}>
      <motion.div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        animate={{ rotateX: hovered ? 42 : 0, scale: hovered ? 0.92 : 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="relative w-[220px] cursor-pointer rounded-2xl border border-neutral-800 bg-neutral-950 p-4 text-white shadow-2xl">
        <div className="h-24 rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-900 p-3 flex items-end justify-between">
          <span className="font-mono text-[10px] text-neutral-400">PIN-01</span>
          <span className="h-2 w-2 rounded-full bg-[var(--component-accent)]" />
        </div>
        <p className="mt-3 text-[14px] font-semibold">Studio Window</p>
        <p className="text-[11px] text-neutral-400">Hover to lift the location pin.</p>
      </motion.div>
      <motion.div animate={{ opacity: hovered ? 1 : 0, y: hovered ? -58 : -30 }} transition={{ duration: 0.28 }}
        className="pointer-events-none absolute flex flex-col items-center">
        <span className="rounded-full border border-[var(--component-accent)] bg-neutral-950 px-3 py-1 text-[11px] font-semibold text-white shadow-lg">flawik.ui/pin</span>
        <span className="h-12 w-px bg-gradient-to-b from-[var(--component-accent)] to-transparent" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--component-accent)] shadow-lg" />
      </motion.div>
    </div>
  );
}
export default Lw3dAnimatedPin;
