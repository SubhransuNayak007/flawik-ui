import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';

/**
 * KokonutCartButton — "Add +" pill that morphs in place into a "− n +" stepper with press-and-hold repeat.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutCartButton({
  quantity: quantityProp,
  defaultQuantity = 0,
  max = 9,
  name = 'Catnip Pouch',
  label = 'Add',
  onQuantityChange,
  className = '',
}) {
  const [ownQuantity, setOwnQuantity] = useState(defaultQuantity);
  const value = quantityProp ?? ownQuantity;
  const [showLimit, setShowLimit] = useState(false);
  const valueRef = useRef(value);
  const holdRef = useRef(null);
  const limitRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const open = value > 0;

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => () => {
    clearTimeout(holdRef.current);
    clearTimeout(limitRef.current);
  }, []);

  const commit = useCallback(
    (next) => {
      const clamped = Math.min(max, Math.max(0, next));
      if (clamped === valueRef.current) return;
      if (quantityProp === undefined) {
        valueRef.current = clamped;
        setOwnQuantity(clamped);
      }
      onQuantityChange?.(clamped);
    },
    [max, quantityProp, onQuantityChange]
  );

  const step = useCallback(
    (delta) => {
      if (delta > 0 && valueRef.current >= max) {
        setShowLimit(true);
        clearTimeout(limitRef.current);
        limitRef.current = setTimeout(() => setShowLimit(false), 1500);
        return false;
      }
      commit(valueRef.current + delta);
      return true;
    },
    [commit, max]
  );

  const startHold = (delta) => {
    clearTimeout(holdRef.current);
    const repeat = (delay) => {
      holdRef.current = setTimeout(() => {
        if (delta < 0 && valueRef.current <= 1) return;
        if (step(delta)) repeat(Math.max(60, delay * 0.8));
      }, delay);
    };
    holdRef.current = setTimeout(() => {
      if (delta < 0 && valueRef.current <= 1) return;
      if (step(delta)) repeat(140);
    }, 380);
  };

  const stopHold = () => clearTimeout(holdRef.current);

  return (
    <div className={`inline-flex flex-col items-center gap-2 ${className}`}>
      <motion.div
        layout={!reduceMotion}
        className={`inline-flex h-10 items-center rounded-full border p-1 ${
          open
            ? 'border-[var(--component-accent-fill,#0071eb)] bg-[var(--component-accent-fill,#0071eb)] text-white'
            : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
        }`}
      >
        {!open ? (
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={`Add ${name}`}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <span>{label}</span>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => step(-1)}
              onPointerDown={() => startHold(-1)}
              onPointerUp={stopHold}
              onPointerLeave={stopHold}
              aria-label={value === 1 ? `Remove ${name}` : `Decrease ${name} quantity`}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {value === 1 ? <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> : <Minus className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
            <span className="min-w-[24px] text-center text-[13px] font-semibold tabular-nums" aria-live="polite">
              {value}
            </span>
            <button
              type="button"
              onClick={() => step(1)}
              onPointerDown={() => startHold(1)}
              onPointerUp={stopHold}
              onPointerLeave={stopHold}
              aria-label={`Increase ${name} quantity`}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </motion.div>
      <AnimatePresence>
        {showLimit && (
          <motion.span
            initial={reduceMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-[11px] font-semibold text-[var(--text-secondary)]"
          >
            Limit {max} per basket
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
