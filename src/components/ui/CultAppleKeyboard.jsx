import React, { useState } from 'react';

const KEYS = ['Q', 'W', 'E', 'R', 'T', 'Y'];

/**
 * CultAppleKeyboard — tactile sculpted monochrome keycap row lighting blue on press.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultAppleKeyboard() {
  const [pressed, setPressed] = useState('W');
  return (
    <div className="flex gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-3 shadow-inner">
      {KEYS.map((k) => {
        const active = pressed === k;
        return (
          <button
            key={k}
            type="button"
            onClick={() => setPressed(k)}
            className={`flex h-11 w-11 items-center justify-center rounded-xl border font-mono text-[14px] font-semibold transition-transform active:translate-y-[2px] ${
              active
                ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white shadow-sm'
                : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[0_3px_0_var(--border-strong)]'
            }`}
          >
            {k}
          </button>
        );
      })}
    </div>
  );
}
