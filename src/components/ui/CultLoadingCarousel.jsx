import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PHASES = [
  'Indexing React components',
  'Verifying monochrome tokens',
  'Preparing WebGL2 shaders',
  'Ready for copy & paste',
];

/**
 * CultLoadingCarousel — rotating status carousel cycling through
 * crisp blur-fade loading phrases with dot indicators.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultLoadingCarousel({ className = '' }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % PHASES.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`flex w-full max-w-[320px] flex-col items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-7 text-center ${className}`}>
      <div className="relative flex h-8 w-full items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.28 }}
            className="text-[14px] font-semibold text-[var(--text-primary)]"
          >
            {PHASES[idx]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-1.5">
        {PHASES.map((phase, i) => (
          <button
            key={phase}
            type="button"
            aria-label={`Show status ${i + 1}`}
            onClick={() => setIdx(i)}
            className={`h-1.5 cursor-pointer rounded-full transition-transform ${
              idx === i ? 'w-6 bg-[var(--component-accent-fill,#0071eb)]' : 'w-1.5 bg-[var(--border-strong)]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
