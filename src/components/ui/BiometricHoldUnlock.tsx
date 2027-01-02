import React, { useEffect, useRef, useState } from 'react';
import { Fingerprint, LockOpen } from 'lucide-react';

export interface BiometricHoldUnlockProps {
  holdDurationMs?: number;
  label?: string;
  unlockedLabel?: string;
  onUnlock?: () => void;
  className?: string;
}

export default function BiometricHoldUnlock({
  holdDurationMs = 1350,
  label = 'Hold to unlock vault',
  unlockedLabel = 'Cat notes unlocked',
  onUnlock,
  className = '',
}: BiometricHoldUnlockProps) {
  const [progress, setProgress] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [holding, setHolding] = useState(false);
  const startRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  const stopHold = () => {
    setHolding(false);
    cancelAnimationFrame(rafRef.current);
    if (!unlocked) setProgress(0);
  };

  const beginHold = () => {
    if (unlocked) {
      setUnlocked(false);
      setProgress(0);
      return;
    }
    setHolding(true);
    startRef.current = performance.now();

    const step = (now: number) => {
      const pct = Math.min(1, (now - startRef.current) / holdDurationMs);
      setProgress(pct);
      if (pct >= 1) {
        setHolding(false);
        setUnlocked(true);
        onUnlock?.();
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <button
        type="button"
        onPointerDown={beginHold}
        onPointerUp={stopHold}
        onPointerLeave={stopHold}
        onPointerCancel={stopHold}
        onKeyDown={(e) => {
          if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) beginHold();
        }}
        onKeyUp={(e) => {
          if (e.key === ' ' || e.key === 'Enter') stopHold();
        }}
        aria-label={unlocked ? 'Lock again' : label}
        className="relative flex h-24 w-24 select-none touch-none items-center justify-center rounded-full bg-[var(--surface)] outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)]"
        style={{
          boxShadow: holding
            ? '0 0 0 6px rgba(0, 122, 255, 0.14)'
            : '0 8px 24px rgba(0, 0, 0, 0.08)',
          transition: 'box-shadow 180ms ease, transform 140ms ease',
        }}
      >
        <svg viewBox="0 0 92 92" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
          <circle
            cx="46"
            cy="46"
            r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth="3.5"
          />
          <circle
            cx="46"
            cy="46"
            r={radius}
            fill="none"
            stroke={unlocked ? 'var(--component-accent,#007aff)' : 'var(--component-accent,#007aff)'}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - progress)}
          />
        </svg>
        {unlocked ? (
          <LockOpen className="h-8 w-8 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
        ) : (
          <Fingerprint
            className="h-9 w-9"
            style={{
              color: holding ? 'var(--component-accent,#007aff)' : 'var(--text-primary)',
              transition: 'color 160ms ease',
            }}
            aria-hidden="true"
          />
        )}
      </button>
      <p className="text-[13px] font-semibold text-[var(--text-primary)]" aria-live="polite">
        {unlocked ? unlockedLabel : holding ? `${Math.round(progress * 100)}% verified` : label}
      </p>
      <p className="text-[12px] text-[var(--text-secondary)]">
        {unlocked ? 'Tap once to lock again.' : 'Press and hold until the ring closes.'}
      </p>
    </div>
  );
}
