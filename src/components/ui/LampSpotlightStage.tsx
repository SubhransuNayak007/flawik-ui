import React from 'react';
import { motion } from 'framer-motion';

export interface LampSpotlightStageProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function LampSpotlightStage({
  title = 'Built in pure light',
  subtitle = 'Hairline monochrome chrome focused by one crisp beam.',
  className = '',
}: LampSpotlightStageProps) {
  return (
    <div
      className={`relative flex h-64 w-full max-w-2xl flex-col items-center justify-center overflow-hidden rounded-3xl border border-[var(--neutral-800,#262626)] bg-[var(--neutral-950,#0a0a0a)] px-6 text-center text-white ${className}`}
    >
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0.35, opacity: 0.4 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-12 h-[2px] w-72 origin-center rounded-full bg-[var(--component-accent,#4da3ff)]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.2, scaleX: 0.5 }}
        animate={{ opacity: 0.55, scaleX: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-12 h-40 w-[440px] origin-top"
        style={{
          background:
            'conic-gradient(from 90deg at 50% 0%, transparent 0deg, rgba(77,163,255,0.28) 55deg, rgba(255,255,255,0.16) 90deg, rgba(77,163,255,0.28) 125deg, transparent 180deg)',
          filter: 'blur(18px)',
        }}
      />

      <motion.h3
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15 }}
        className="relative z-10 mt-10 text-[clamp(1.6rem,3.4vw,2.4rem)] font-semibold tracking-[-0.03em] text-white"
      >
        {title}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.28 }}
        className="relative z-10 mt-2 max-w-sm text-[13px] text-[var(--neutral-400,#a3a3a3)]"
      >
        {subtitle}
      </motion.p>
    </div>
  );
}
