import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CultBorderBeamInput — focused input framed by a subtle orbiting blue beam on focus.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultBorderBeamInput() {
  const [focused, setFocused] = useState(false);
  const [val, setVal] = useState('');
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative w-full max-w-[300px] overflow-hidden rounded-xl p-[1.5px]">
      {focused && !reduceMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 3.6, ease: 'linear' }}
          style={{ background: 'conic-gradient(from 0deg, transparent 60%, #007AFF 85%, transparent 100%)' }}
          className="pointer-events-none absolute -inset-[120%]"
        />
      )}
      <input
        type="text"
        value={val}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Focus to activate beam..."
        className="relative w-full rounded-[10.5px] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-subtle)]"
      />
    </div>
  );
}
