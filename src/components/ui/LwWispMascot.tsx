// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
export function LwWispMascot() {
  const [look, setLook] = useState({ x: 0, y: 0 });
  return (
    <div onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setLook({ x: Math.max(-6, Math.min(6, (e.clientX - (r.left + r.width / 2)) / 12)), y: Math.max(-4, Math.min(4, (e.clientY - (r.top + r.height / 2)) / 12)) });
      }}
      className="flex h-28 w-28 items-center justify-center rounded-full border border-neutral-800 bg-neutral-950 shadow-xl">
      <motion.div animate={{ x: look.x, y: look.y }} className="flex gap-4">
        <span className="h-4 w-3 rounded-full bg-white" />
        <span className="h-4 w-3 rounded-full bg-[#4da3ff]" />
      </motion.div>
    </div>
  );
}
export default LwWispMascot;
