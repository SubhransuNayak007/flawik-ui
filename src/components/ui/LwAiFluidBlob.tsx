// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React from 'react';
import { motion } from 'framer-motion';
export function LwAiFluidBlob() {
  return (
    <div className="relative flex h-[170px] w-[170px] items-center justify-center rounded-full border border-neutral-800 bg-neutral-950 overflow-hidden shadow-xl">
      <motion.div animate={{ borderRadius: ['42% 58% 60% 40% / 45% 50% 50% 55%', '60% 40% 42% 58% / 55% 40% 60% 45%', '42% 58% 60% 40% / 45% 50% 50% 55%'], rotate: 360 }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        className="h-28 w-28 opacity-90"
        style={{ background: 'radial-gradient(circle at 30% 30%, #ffffff, #4da3ff 45%, #007aff 75%, #0a0a0a)' }} />
    </div>
  );
}
export default LwAiFluidBlob;
