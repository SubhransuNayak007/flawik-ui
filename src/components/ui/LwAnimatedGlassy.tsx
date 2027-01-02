// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React from 'react';
import { motion } from 'framer-motion';
export function LwAnimatedGlassy() {
  return (
    <div className="relative h-[190px] w-full max-w-[360px] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
      <motion.div animate={{ x: [-40, 220, -40], y: [-10, 60, -10] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="h-36 w-36 rounded-full bg-[#007aff]/45 blur-2xl" />
      <div className="absolute inset-4 flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-5 text-white backdrop-blur-xl">
        <span className="font-mono text-[10px] text-neutral-300">Animated Glassy</span>
        <p className="text-[14px] font-semibold">Ambient specular drift beneath frosted glass.</p>
      </div>
    </div>
  );
}
export default LwAnimatedGlassy;
