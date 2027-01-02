// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useRef, useState } from 'react';
import { cn } from './lw/cn';

export interface InputOtpProps {
  length?: number;
  value?: string;
  onChange?: (val: string) => void;
  className?: string;
}

export function InputOtp({ length = 6, value, onChange, className }: InputOtpProps) {
  const [internal, setInternal] = useState('');
  const val = value ?? internal;
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const update = (next: string) => {
    const clean = next.replace(/\D/g, '').slice(0, length);
    setInternal(clean);
    onChange?.(clean);
  };

  const handleChange = (idx: number, char: string) => {
    const digit = char.replace(/\D/g, '').slice(-1);
    const chars = Array.from({ length }, (_, i) => val[i] || '');
    chars[idx] = digit;
    update(chars.join(''));
    if (digit && idx < length - 1) refs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !val[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      refs.current[idx - 1]?.focus();
    } else if (e.key === 'ArrowRight' && idx < length - 1) {
      refs.current[idx + 1]?.focus();
    }
  };

  return (
    <div
      className={cn('inline-flex items-center gap-2', className)}
      onPaste={(e) => {
        const text = e.clipboardData.getData('text');
        if (text) {
          e.preventDefault();
          update(text);
        }
      }}
    >
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={val[i] || ''}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          aria-label={`Digit ${i + 1}`}
          className="h-11 w-10 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-center font-mono text-[16px] font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]"
        />
      ))}
    </div>
  );
}

export default InputOtp;
