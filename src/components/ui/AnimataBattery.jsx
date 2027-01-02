import React, { useEffect, useRef } from 'react';
import { BatteryMediumIcon } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataBattery — single-tile charge widget with animated radial progress ring and tabular percentage.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataBattery({ className = '', level = 72 }) {
  const reduceMotion = useReducedMotion();
  const clamped = Math.min(100, Math.max(0, level));
  const circumference = 2 * Math.PI * 40;
  const gap = ((100 - clamped) / 100) * circumference;
  const circleRef = useRef(null);

  useEffect(() => {
    const circle = circleRef.current;
    if (!circle) return;
    if (reduceMotion) {
      circle.style.transition = 'none';
      circle.style.strokeDashoffset = String(gap);
      return;
    }
    circle.getBoundingClientRect();
    circle.style.transition = 'stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)';
    circle.style.strokeDashoffset = String(gap);
  }, [gap, reduceMotion]);

  return (
    <div
      className={cn(
        'relative flex size-52 flex-col rounded-3xl border border-[var(--component-accent)] bg-[var(--component-accent-fill)] p-4 text-white shadow-md',
        className,
      )}
    >
      <div className="relative size-14 shrink-0">
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden="true">
          <circle cx={50} cy={50} r={40} className="stroke-white/25" strokeWidth={8} fill="none" />
          <circle
            ref={circleRef}
            cx={50}
            cy={50}
            r={40}
            className="stroke-white"
            strokeWidth={8}
            fill="none"
            strokeDashoffset={reduceMotion ? gap : circumference}
            strokeDasharray={circumference}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <BatteryMediumIcon className="text-white/95" size={22} strokeWidth={1.75} />
        </div>
      </div>

      <div className="mt-auto flex items-baseline gap-0.5 text-white">
        <span className="text-[34px] font-semibold leading-none tabular-nums tracking-tight">
          {clamped}
        </span>
        <span className="pb-1 text-[15px] font-medium leading-none">%</span>
      </div>
    </div>
  );
}
