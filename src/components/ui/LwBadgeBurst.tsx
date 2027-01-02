// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
export function LwBadgeBurst() {
  const [burst, setBurst] = useState(0);
  return (
    <div className="relative inline-flex items-center justify-center">
      {burst > 0 && Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <motion.span key={`${burst}-${i}`} initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(a) * 44, y: Math.sin(a) * 32, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="pointer-events-none absolute h-2 w-2 rounded-full bg-[var(--component-accent)]" />
        );
      })}
      <button type="button" onClick={() => setBurst((b) => b + 1)}
        className="rounded-full border border-[var(--component-accent)] bg-[var(--component-accent-fill)] px-4 py-1.5 text-[12px] font-semibold text-white shadow-sm">
        Click to burst ({burst})
      </button>
    </div>
  );
}
export default LwBadgeBurst;
