import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MODES = {
  idle: { scale: 0.92, duration: 4.5, label: 'Idle' },
  listen: { scale: 1.08, duration: 1.8, label: 'Listen' },
  think: { scale: 1.18, duration: 1.1, label: 'Think' },
};

/**
 * CultAiBlobWarp — morphing layered AI blob orb adapting cadence and
 * scale across Idle, Listen, and Think modes.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultAiBlobWarp({ className = '' }) {
  const [mode, setMode] = useState('listen');
  const m = MODES[mode];

  return (
    <div className={`flex flex-col items-center gap-5 ${className}`}>
      <div className="relative flex h-32 w-32 items-center justify-center">
        <motion.div
          aria-hidden="true"
          animate={{ scale: [m.scale * 0.92, m.scale, m.scale * 0.92], rotate: [0, 180, 360] }}
          transition={{ duration: m.duration * 2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-24 w-24 bg-[var(--component-accent,#007aff)] opacity-25 blur-xl"
          style={{ borderRadius: '42% 58% 64% 36% / 48% 36% 64% 52%' }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ scale: [0.95, m.scale, 0.95], rotate: [360, 180, 0] }}
          transition={{ duration: m.duration * 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute h-20 w-20 bg-[var(--component-accent-fill,#0071eb)] shadow-[inset_0_2px_10px_rgba(255,255,255,0.45)]"
          style={{ borderRadius: '54% 46% 38% 62% / 50% 60% 40% 50%' }}
        />
      </div>

      <div className="flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-0.5">
        {Object.entries(MODES).map(([k, v]) => (
          <button
            key={k}
            type="button"
            aria-pressed={mode === k}
            onClick={() => setMode(k)}
            className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              mode === k ? 'bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-xs' : 'text-[var(--text-secondary)]'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}
