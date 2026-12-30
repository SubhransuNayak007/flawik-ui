import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * MagicNeonGradientCard — crisp monochrome card wrapped in an animated
 * single-hue blue edge halo with intensity toggle.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicNeonGradientCard({ className = '' }) {
  const [boost, setBoost] = useState(false);

  return (
    <div className={`relative w-full max-w-[320px] rounded-[22px] p-[2px] ${className}`}>
      <motion.div
        aria-hidden="true"
        animate={{ opacity: boost ? [0.75, 1, 0.75] : [0.35, 0.6, 0.35] }}
        transition={{ duration: boost ? 1.8 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 rounded-[22px]"
        style={{
          background:
            'linear-gradient(135deg, var(--component-accent,#007aff), var(--border-strong), var(--component-accent,#007aff))',
          filter: boost ? 'blur(10px)' : 'blur(5px)',
        }}
      />
      <div className="relative rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
        <p className="text-[20px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
          Edge Halo Card
        </p>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
          Single-accent breathing rim built with pure grey and blue tokens.
        </p>
        <button
          type="button"
          aria-pressed={boost}
          onClick={() => setBoost((v) => !v)}
          className={`mt-4 cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
            boost ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-primary)] hover:bg-[var(--border)]'
          }`}
        >
          {boost ? 'Bright rim' : 'Subtle rim'}
        </button>
      </div>
    </div>
  );
}
