import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * ShaderPrismOrb — luminous slowly orbiting sphere backdrop in obsidian and blue.
 * Adapted from ruucm/shadergradient (MIT).
 */
export default function ShaderPrismOrb() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative flex h-48 w-full max-w-[340px] items-center justify-center overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ repeat: Infinity, duration: 14, ease: 'linear' }}
        className="h-32 w-32 rounded-full blur-sm"
        style={{
          background:
            'conic-gradient(from 0deg, #0A0A0A, #0071EB, #4DA3FF, #FFFFFF, #007AFF, #0A0A0A)',
        }}
      />
      <div className="absolute h-20 w-20 rounded-full bg-neutral-950/60 backdrop-blur-md ring-1 ring-white/20" />
    </div>
  );
}
