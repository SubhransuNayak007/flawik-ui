import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CultSvgShapesAnimated — rotating monochrome geometric rings with blue orbital node.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultSvgShapesAnimated({ className = '' }) {
  const reduced = useReducedMotion();

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 180 180" fill="none" aria-hidden="true" className="h-44 w-44">
        <circle cx="90" cy="90" r="72" stroke="var(--border)" strokeWidth="1.25" />
        <motion.g
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '90px', originY: '90px' }}
        >
          <circle cx="90" cy="90" r="54" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="8 6" />
          <circle cx="144" cy="90" r="6" fill="var(--component-accent,#007AFF)" />
        </motion.g>
        <motion.g
          animate={reduced ? undefined : { rotate: -360 }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '90px', originY: '90px' }}
        >
          <rect x="64" y="64" width="52" height="52" rx="12" stroke="var(--text-primary)" strokeWidth="1.5" />
        </motion.g>
      </svg>
    </div>
  );
}
