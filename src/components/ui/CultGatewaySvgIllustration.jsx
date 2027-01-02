import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CultGatewaySvgIllustration — vector hub-and-spoke gateway topology with animated signal pulse.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultGatewaySvgIllustration({ className = '' }) {
  const reduced = useReducedMotion();

  return (
    <div className={`w-full max-w-[380px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <svg viewBox="0 0 320 140" fill="none" aria-hidden="true" className="w-full h-auto">
        <line x1="60" y1="35" x2="160" y2="70" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="60" y1="105" x2="160" y2="70" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="160" y1="70" x2="260" y2="70" stroke="var(--component-accent,#007AFF)" strokeWidth="2" />

        {!reduced && (
          <motion.circle
            r="4"
            cy="70"
            fill="var(--component-accent,#007AFF)"
            initial={{ cx: 160 }}
            animate={{ cx: [160, 260] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        <rect x="24" y="20" width="44" height="30" rx="8" fill="var(--sunken)" stroke="var(--border-strong)" />
        <rect x="24" y="90" width="44" height="30" rx="8" fill="var(--sunken)" stroke="var(--border-strong)" />
        <rect x="134" y="50" width="52" height="40" rx="10" fill="var(--surface)" stroke="var(--component-accent,#007AFF)" strokeWidth="1.75" />
        <rect x="248" y="52" width="48" height="36" rx="10" fill="var(--sunken)" stroke="var(--border-strong)" />
      </svg>
    </div>
  );
}
