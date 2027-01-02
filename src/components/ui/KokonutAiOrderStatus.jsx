import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Check } from 'lucide-react';

/**
 * KokonutAiOrderStatus — live bookmobile delivery tracker with animated route progress and ETA countdown.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiOrderStatus({
  merchant = 'Flawik Bookshop',
  orderId = 'CAT-408',
  courier = 'Milo Cart',
  initialMinutes = 6,
  className = '',
}) {
  const [progress, setProgress] = useState(0.55);
  const [minutes, setMinutes] = useState(initialMinutes);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => (p >= 1 ? 0.35 : Math.min(1, p + 0.15)));
      setMinutes((m) => (m <= 1 ? initialMinutes : m - 1));
    }, 2000);
    return () => clearInterval(id);
  }, [initialMinutes]);

  const arrived = progress >= 1;

  return (
    <div className={`w-full max-w-[350px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[13px] font-semibold text-[var(--text-primary)]">{merchant}</div>
          <div className="text-[11px] text-[var(--text-subtle)]">
            {orderId} · {courier}
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] tabular-nums">
          {arrived ? <Check className="h-3 w-3 text-[var(--component-accent,#007aff)]" aria-hidden="true" /> : null}
          {arrived ? 'At door' : `${minutes} min`}
        </span>
      </div>

      <div className="mt-4">
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--sunken)]">
          <motion.div
            animate={{ scaleX: progress }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full bg-[var(--component-accent-fill,#0071eb)]"
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1">
            <BookOpen className="h-3 w-3" aria-hidden="true" />
            Bindery
          </span>
          <span>East Window Desk</span>
        </div>
      </div>
    </div>
  );
}
