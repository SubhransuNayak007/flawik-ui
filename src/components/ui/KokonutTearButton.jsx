import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

const HOLES = 7;

/**
 * KokonutTearButton — perforated ticket button you can pull or click to tear off the stub.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutTearButton({
  title = 'Reading Room Pass',
  subtitle = 'Sunny Window · Seat 4B',
  stubLabel = 'TEAR',
  tornLabel = 'Admitted',
  onTear,
  className = '',
}) {
  const [pull, setPull] = useState(0);
  const [torn, setTorn] = useState(false);
  const dragging = useRef(false);
  const startY = useRef(0);
  const reduceMotion = useReducedMotion();

  const completeTear = useCallback(() => {
    setPull(1);
    setTorn(true);
    onTear?.();
  }, [onTear]);

  const handlePointerDown = (e) => {
    if (torn) return;
    dragging.current = true;
    startY.current = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragging.current || torn) return;
    const dy = Math.max(0, e.clientY - startY.current);
    const next = Math.min(1, dy / 48);
    setPull(next);
    if (next >= 0.85) {
      dragging.current = false;
      completeTear();
    }
  };

  const handlePointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (pull > 0.45) {
      completeTear();
    } else if (pull < 0.08) {
      completeTear();
    } else {
      setPull(0);
    }
  };

  useEffect(() => {
    if (!torn) return undefined;
    const timer = setTimeout(() => {}, 0);
    return () => clearTimeout(timer);
  }, [torn]);

  const reset = () => {
    setTorn(false);
    setPull(0);
  };

  const stubAngle = reduceMotion ? 0 : pull * 30;
  const stubDrop = torn ? (reduceMotion ? 12 : 44) : pull * 8;

  return (
    <div className={`inline-flex flex-col items-center gap-3 ${className}`}>
      <div className="relative flex select-none items-stretch">
        <div className="flex h-[68px] w-[210px] flex-col justify-center rounded-l-xl border border-r-0 border-[var(--border-strong)] bg-neutral-900 px-4 text-white">
          <span className="text-[13px] font-semibold leading-tight">
            {torn ? tornLabel : title}
          </span>
          <span className="mt-0.5 text-[11px] text-neutral-400">{subtitle}</span>
        </div>

        <div className="flex flex-col justify-between border-y border-[var(--border-strong)] bg-neutral-900 py-1.5">
          {Array.from({ length: HOLES }).map((_, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                pull > i / HOLES ? 'bg-[var(--component-accent,#007aff)]' : 'bg-neutral-700'
              }`}
            />
          ))}
        </div>

        <motion.button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !torn) {
              e.preventDefault();
              completeTear();
            }
          }}
          aria-label={torn ? 'Ticket torn' : 'Tear ticket stub'}
          animate={{
            rotate: torn ? (reduceMotion ? 0 : 28) : stubAngle,
            y: stubDrop,
            x: torn ? (reduceMotion ? 8 : 16) : 0,
            opacity: torn ? 0.35 : 1,
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          style={{ transformOrigin: '0% 100%' }}
          className="flex h-[68px] w-[72px] cursor-grab items-center justify-center rounded-r-xl border border-l-0 border-[var(--border-strong)] bg-neutral-900 text-[11px] font-semibold tracking-wider text-neutral-200 active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {stubLabel}
        </motion.button>
      </div>

      {torn && (
        <button
          type="button"
          onClick={reset}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          New pass
        </button>
      )}
    </div>
  );
}
