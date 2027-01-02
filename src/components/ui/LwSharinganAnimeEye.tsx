// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
export function LwSharinganAnimeEye() {
  const [spin, setSpin] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <button type="button" onClick={() => setSpin((s) => !s)} aria-label="Toggle rotation"
        className="relative flex h-28 w-28 items-center justify-center rounded-full border-4 border-neutral-900 bg-neutral-950 shadow-xl">
        <motion.div animate={{ rotate: spin ? 360 : 0 }} transition={{ duration: 4, repeat: spin ? Infinity : 0, ease: 'linear' }}
          className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#007aff]">
          <span className="h-5 w-5 rounded-full bg-white" />
          {[0, 120, 240].map((deg) => (
            <span key={deg} className="absolute h-3 w-3 rounded-full bg-[#4da3ff]"
              style={{ transform: `rotate(${deg}deg) translateY(-28px)` }} />
          ))}
        </motion.div>
      </button>
      <span className="text-[11px] text-[var(--text-subtle)]">Click to {spin ? 'pause' : 'spin'}</span>
    </div>
  );
}
export default LwSharinganAnimeEye;
