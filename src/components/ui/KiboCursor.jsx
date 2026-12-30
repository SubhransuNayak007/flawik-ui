import React from 'react';
import { MousePointer2 } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * KiboCursor — multiplayer collaborator pointer flag gliding smoothly across a canvas.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboCursor({ name = 'Miso', className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <div className={`relative h-44 w-full max-w-[340px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] ${className}`}>
      <motion.div
        animate={reduceMotion ? { x: 110, y: 64 } : { x: [48, 200, 120, 48], y: [36, 76, 118, 36] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
        className="absolute left-0 top-0 flex items-start gap-1"
      >
        <MousePointer2 className="h-4 w-4 fill-[var(--component-accent)] text-[var(--component-accent)]" aria-hidden="true" />
        <span className="mt-3 rounded-full bg-[var(--component-accent-fill)] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
          {name}
        </span>
      </motion.div>
    </div>
  );
}
