import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_ITEMS = [
  { progress: 35, label: 'Mon' },
  { progress: 70, label: 'Tue' },
  { progress: 55, label: 'Wed' },
  { progress: 90, label: 'Thu' },
  { progress: 45, label: 'Fri' },
  { progress: 80, label: 'Sat' },
  { progress: 60, label: 'Sun' },
];

/**
 * AnimataBarChart — staggered rising vertical bar chart using transform scaleY.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataBarChart({
  items = DEFAULT_ITEMS,
  className,
  height = 140,
}) {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced) {
      setMounted(true);
      return undefined;
    }
    const timeout = setTimeout(() => setMounted(true), 120);
    return () => clearTimeout(timeout);
  }, [prefersReduced]);

  return (
    <div
      className={cn(
        'relative box-border flex w-full items-end gap-1.5 overflow-hidden',
        className,
      )}
      style={{ height }}
    >
      {items.map((item, index) => {
        const clamped = Math.min(100, Math.max(0, item.progress));
        const scale = mounted ? clamped / 100 : 0;
        return (
          <div
            className={cn('flex h-full flex-1 flex-col items-center justify-end', item.containerClassName)}
            key={`bar_${index}`}
            title={item.label}
          >
            <div
              style={{
                transform: `scaleY(${scale})`,
                transformOrigin: 'bottom',
                transitionDelay: prefersReduced ? '0ms' : `${index * 40}ms`,
              }}
              className={cn(
                'h-full w-full rounded-t-md bg-[var(--component-accent)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                item.className,
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
