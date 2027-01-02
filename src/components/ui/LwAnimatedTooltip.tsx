// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
const PEOPLE = [
  { name: 'Miso', role: 'Window Lead' },
  { name: 'Biscuit', role: 'Archive Lead' },
  { name: 'Pepper', role: 'Rain Watch' },
  { name: 'Nori', role: 'Desk Guard' },
];
export function LwAnimatedTooltip() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className="flex items-center -space-x-2 pt-10">
      {PEOPLE.map((p, i) => (
        <div key={p.name} className="relative" onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
          <AnimatePresence>
            {hovered === i && (
              <motion.div initial={{ opacity: 0, y: 8, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.92 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-1.5 text-center text-white shadow-lg">
                <p className="text-[11px] font-semibold leading-none">{p.name}</p>
                <p className="mt-0.5 text-[10px] text-neutral-400 leading-none">{p.role}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--surface)] bg-neutral-900 text-[13px] font-semibold text-white transition-transform hover:z-10 hover:scale-110">
            {p.name[0]}
          </button>
        </div>
      ))}
    </div>
  );
}
export default LwAnimatedTooltip;
