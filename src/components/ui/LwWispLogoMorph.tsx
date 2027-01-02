// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
export function LwWispLogoMorph() {
  const [alt, setAlt] = useState(false);
  return (
    <button type="button" onClick={() => setAlt((a) => !a)} aria-label="Morph mark"
      className="flex h-24 w-24 items-center justify-center rounded-3xl border border-neutral-800 bg-neutral-950 shadow-xl">
      <motion.div animate={{ rotate: alt ? 135 : 0, borderRadius: alt ? '50%' : '22%', scale: alt ? 0.85 : 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="h-12 w-12 bg-gradient-to-tr from-[#007aff] to-white" />
    </button>
  );
}
export default LwWispLogoMorph;
