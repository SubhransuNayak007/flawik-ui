import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CultBorderBeamCard — sleek card ringed by a rotating monochrome/blue conic beam.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultBorderBeamCard() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative w-[310px] overflow-hidden rounded-2xl p-[1.5px]">
      <motion.div
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
        style={{ background: 'conic-gradient(from 0deg, transparent 70%, #007AFF 88%, transparent 100%)' }}
        className="pointer-events-none absolute -inset-[60%]"
      />
      <div className="relative rounded-[14.5px] bg-[var(--surface)] p-5">
        <p className="text-[12px] font-semibold text-[var(--component-accent)]">Highlighted card</p>
        <h3 className="mt-1 text-[17px] font-semibold text-[var(--text-primary)]">Rotating accent beam</h3>
        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">Pure conic-gradient rotation behind a masked surface.</p>
      </div>
    </div>
  );
}
