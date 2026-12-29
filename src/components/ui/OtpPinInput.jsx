import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function OtpPinInput({
  length = 6,
  onComplete,
  className = '',
}) {
  const [rawDigits, setRawDigits] = useState(() => Array(length).fill(''));
  const inputsRef = useRef([]);
  const reduceMotion = useReducedMotion();

  const digits = Array.from({ length }, (_, i) => rawDigits[i] ?? '');

  const update = (next) => {
    setRawDigits(next);
    if (next.every((d) => d.length === 1)) {
      onComplete?.(next.join(''));
    }
  };

  const handleChange = (index, raw) => {
    const clean = raw.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[index] = '';
      update(next);
      return;
    }
    const next = [...digits];
    clean.slice(0, length - index).split('').forEach((char, offset) => {
      next[index + offset] = char;
    });
    update(next);
    const focusAt = Math.min(length - 1, index + clean.length);
    inputsRef.current[focusAt]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      e.preventDefault();
      const next = [...digits];
      next[index - 1] = '';
      update(next);
      inputsRef.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      inputsRef.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      e.preventDefault();
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    e.preventDefault();
    const next = Array(length).fill('');
    pasted.split('').forEach((char, i) => {
      next[i] = char;
    });
    update(next);
    inputsRef.current[Math.min(length - 1, pasted.length)]?.focus();
  };

  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      role="group"
      aria-label="One-time verification code"
      onPaste={handlePaste}
    >
      {digits.map((digit, i) => (
        <motion.div
          key={i}
          animate={digit && !reduceMotion ? { scale: [1, 1.08, 1] } : { scale: 1 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <input
            ref={(el) => {
              inputsRef.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            value={digit}
            aria-label={`Digit ${i + 1}`}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className={`h-13 w-11 rounded-2xl border text-center font-mono text-[20px] font-semibold tabular-nums outline-none transition-colors focus-visible:border-[var(--component-accent,#007aff)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]/20 ${
              digit
                ? 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[0_2px_8px_-4px_rgba(0,0,0,0.14)]'
                : 'border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)]'
            }`}
          />
        </motion.div>
      ))}
    </div>
  );
}
