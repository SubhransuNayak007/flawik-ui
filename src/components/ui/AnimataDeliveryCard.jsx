import React, { useEffect, useState } from 'react';
import { LocateIcon, TruckIcon } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataDeliveryCard — compact shipment status widget with animated route track and truck marker.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataDeliveryCard({
  className = '',
  progress = 64,
  arrivalTime = '09:26',
  location = 'Reading Room',
  timeAgo = '30 min',
  simulateProgress = false,
}) {
  const reduceMotion = useReducedMotion();
  const [demoProgress, setDemoProgress] = useState(progress);
  const [arrived, setArrived] = useState(() => Boolean(reduceMotion));

  const displayProgress = simulateProgress ? demoProgress : progress;
  const clamped = Math.min(100, Math.max(0, displayProgress));
  const status = clamped <= 0 ? 'Processing' : clamped >= 100 ? 'Delivered' : 'In transit';
  const headline = clamped >= 100 ? 'Arrived' : 'Arrives today';

  useEffect(() => {
    if (reduceMotion) return undefined;
    const frame = requestAnimationFrame(() => setArrived(true));
    return () => cancelAnimationFrame(frame);
  }, [reduceMotion]);

  useEffect(() => {
    if (!simulateProgress || reduceMotion) return undefined;
    const id = setInterval(() => {
      setDemoProgress((current) => (current >= 100 ? 0 : Math.min(100, current + 30)));
    }, 3000);
    return () => clearInterval(id);
  }, [simulateProgress, reduceMotion]);

  const ratio = (arrived ? clamped : 0) / 100;

  return (
    <div
      className={cn(
        'relative flex size-52 flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <div className="relative shrink-0">
        <p className="text-[12px] font-medium leading-none text-[var(--text-secondary)]">{headline}</p>
        <p className="mt-1 text-[22px] font-normal leading-none tabular-nums tracking-tight text-[var(--text-primary)]">
          {arrivalTime}
        </p>
      </div>

      <p className="relative mt-5 shrink-0 text-[12px] font-semibold leading-none text-[var(--component-accent)]">
        {status}
      </p>

      <div className="relative mx-1 mt-5 h-0.5 shrink-0 bg-[var(--border-strong)]">
        <div className="absolute left-0 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-[var(--component-accent)]" />
        <div className="absolute right-0 top-1/2 z-10 size-2.5 -translate-y-1/2 rounded-full bg-[var(--border-strong)]" />
        <div
          className="h-full w-full origin-left bg-[var(--component-accent)] transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `scaleX(${ratio})` }}
        />
        <div
          className="absolute inset-0 transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(${ratio * 100}%)` }}
        >
          <TruckIcon
            className="absolute left-0 top-1/2 z-20 size-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--component-accent-fill)] p-1.5 text-white shadow-sm"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="relative mt-auto flex items-start gap-1.5">
        <LocateIcon className="mt-0.5 size-4 shrink-0 text-[var(--text-secondary)]" strokeWidth={2} aria-hidden="true" />
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold leading-tight text-[var(--text-primary)]">{location}</p>
          <p className="mt-0.5 text-[12px] leading-none tabular-nums text-[var(--text-secondary)]">
            {timeAgo} ago
          </p>
        </div>
      </div>
    </div>
  );
}
