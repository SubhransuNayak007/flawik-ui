import React, { useEffect, useState } from 'react';
import { Armchair, Plane } from 'lucide-react';

const cn = (...c) => c.filter(Boolean).join(' ');

const getTime = () => {
  const now = new Date();
  return now.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
};

/**
 * AnimataFlightWidget — notched boarding-pass widget with vertical airline stub, seat badge, and live time.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFlightWidget({ className = '' }) {
  const [formattedTime, setFormattedTime] = useState(() => getTime());

  useEffect(() => {
    const now = new Date();
    const secondsUntilNextMinute = 60 - now.getSeconds();
    const timeout = setTimeout(() => {
      setFormattedTime(getTime());
    }, secondsUntilNextMinute * 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="w-fit drop-shadow-md">
      <div
        className={cn(
          'relative size-52 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 pl-20 text-[var(--text-primary)]',
          className,
        )}
        style={{
          maskImage:
            'radial-gradient(circle 8px at 4rem 0, transparent 97%, black), radial-gradient(circle 8px at 4rem 100%, transparent 97%, black)',
          maskComposite: 'intersect',
          WebkitMaskComposite: 'destination-in',
        }}
      >
        <div className="absolute inset-y-0 left-0 w-16 overflow-hidden border-r border-dashed border-[var(--border-strong)] bg-[var(--sunken)]">
          <div className="absolute bottom-0 left-full flex h-16 w-52 origin-bottom-left -rotate-90 items-center justify-center gap-2.5">
            <div className="text-[13px] font-semibold leading-none tracking-widest text-[var(--text-primary)]">
              FLAWIK AIR
            </div>
            <Plane className="size-4 rotate-90 text-[var(--component-accent)]" fill="currentColor" aria-hidden="true" />
          </div>
        </div>

        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1 text-[20px] font-semibold leading-none">
            <p>TOR</p>
            <p>NYC</p>
          </div>
          <div className="rounded-full bg-[var(--component-accent-fill)] px-2 py-1 font-mono text-[12px] font-semibold leading-none text-white">
            A50
          </div>
        </div>
        <p className="mt-4 text-[12px] font-semibold leading-none text-[var(--component-accent)]">Flight</p>
        <div className="mt-1.5 flex items-center justify-between text-[13px] font-semibold leading-none tabular-nums">
          <p>FW951</p>
          <p className="flex items-center gap-1">
            <Armchair className="size-3.5" fill="currentColor" aria-hidden="true" /> 1A
          </p>
        </div>
        <p className="mt-4 text-[12px] font-semibold leading-none text-[var(--component-accent)]">Date &amp; time</p>
        <p className="mt-1.5 text-[13px] font-semibold leading-none tabular-nums">{formattedTime}</p>
      </div>
    </div>
  );
}
