import React, { useRef, useState } from 'react';

/**
 * CossOtpField — crisp 4-digit verification code input advancing focus automatically.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossOtpField() {
  const [digits, setDigits] = useState(['4', '2', '', '']);
  const refs = useRef([]);

  const update = (i, raw) => {
    const ch = raw.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[i] = ch;
    setDigits(next);
    if (ch && i < 3) refs.current[i + 1]?.focus();
  };

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex gap-2">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => { refs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={d}
            aria-label={`Digit ${i + 1}`}
            onChange={(e) => update(i, e.target.value)}
            className="h-12 w-11 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-center font-mono text-[18px] font-semibold text-[var(--text-primary)] outline-none focus:border-[var(--component-accent)] focus:ring-2 focus:ring-[var(--component-accent)]/25"
          />
        ))}
      </div>
      <span className="text-[11px] text-[var(--text-secondary)]">Enter 4-digit code</span>
    </div>
  );
}
