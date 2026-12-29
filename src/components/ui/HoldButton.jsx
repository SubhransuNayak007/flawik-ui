import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

/**
 * HoldButton — press-and-hold confirmation button with smooth scaleX fill
 * bar to prevent accidental triggers. Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function HoldButton({
  label = 'Hold to clear bowl',
  doneLabel = 'Bowl cleared',
  holdMs = 900,
  onConfirm,
  className = '',
}) {
  const [holding, setHolding] = useState(false);
  const [done, setDone] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const start = () => {
    if (done) return;
    setHolding(true);
    timerRef.current = setTimeout(() => {
      setHolding(false);
      setDone(true);
      onConfirm?.();
      timerRef.current = setTimeout(() => setDone(false), 1800);
    }, holdMs);
  };

  const cancel = () => {
    if (timerRef.current && !done) clearTimeout(timerRef.current);
    setHolding(false);
  };

  return (
    <button
      type="button"
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(); }}
      onKeyUp={cancel}
      className={`relative h-12 min-w-[210px] cursor-pointer overflow-hidden rounded-full border px-6 text-[13.5px] font-semibold select-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
        done
          ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
          : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        style={{
          transform: `scaleX(${holding ? 1 : 0})`,
          transitionDuration: holding ? `${holdMs}ms` : '160ms',
        }}
        className="pointer-events-none absolute inset-0 origin-left bg-[var(--component-accent-fill,#0071eb)]/25 transition-transform ease-linear"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {done && <Check className="h-4 w-4" aria-hidden="true" />}
        {done ? doneLabel : label}
      </span>
    </button>
  );
}
