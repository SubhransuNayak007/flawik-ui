import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * ShaderSilkWave — animated monochrome & blue silk-ribbon gradient shader backdrop.
 * Adapted from ruucm/shadergradient (MIT).
 */
export default function ShaderSilkWave() {
  const reduceMotion = useReducedMotion();
  const [calm, setCalm] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-44 w-[340px] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 shadow-lg">
        <motion.div
          aria-hidden="true"
          animate={reduceMotion || calm ? undefined : { x: ['-12%', '12%', '-12%'], rotate: [-8, 8, -8] }}
          transition={{ repeat: Infinity, duration: 9, ease: 'easeInOut' }}
          className="absolute -inset-12 blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at 30% 40%, rgba(77,163,255,0.75) 0%, transparent 55%), radial-gradient(ellipse at 72% 65%, rgba(255,255,255,0.45) 0%, transparent 55%), radial-gradient(ellipse at 50% 20%, rgba(0,113,235,0.65) 0%, transparent 60%)',
          }}
        />
        <span className="absolute bottom-3 left-4 text-[13px] font-semibold text-white">Silk Wave Shader</span>
      </div>
      <button type="button" onClick={() => setCalm((v) => !v)} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[12px] font-semibold text-[var(--text-primary)]">
        {calm ? 'Resume motion' : 'Pause motion'}
      </button>
    </div>
  );
}
