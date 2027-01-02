// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React from 'react';
import { motion } from 'framer-motion';
export function ThreeDSmokeyFrame() {
  return (
    <div className="relative h-[200px] w-full max-w-[360px] overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-neutral-950 p-6">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-16 opacity-60"
        style={{ background: 'conic-gradient(from 0deg, transparent, rgba(77,163,255,0.45), transparent 40%, rgba(212,212,212,0.28), transparent 75%)' }} />
      <div className="relative z-10 flex h-full w-full flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-950/90 p-5 backdrop-blur-md">
        <span className="font-mono text-[11px] text-neutral-400">Smokey Frame</span>
        <div>
          <p className="text-[16px] font-semibold text-white">Volumetric Edge</p>
          <p className="mt-1 text-[12px] text-neutral-400">Soft rotating conic rim framed over a deep obsidian well.</p>
        </div>
      </div>
    </div>
  );
}
export default ThreeDSmokeyFrame;