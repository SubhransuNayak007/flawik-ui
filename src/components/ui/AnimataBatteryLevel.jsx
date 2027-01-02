import React from 'react';
import { Headphones, Laptop, Phone, Watch } from 'lucide-react';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_ITEMS = [
  { level: 100, label: 'Audio', icon: Headphones },
  { level: 40, label: 'Phone', icon: Phone },
  { level: 80, label: 'Laptop', icon: Laptop },
  { level: 20, label: 'Watch', icon: Watch },
];

function MiniRing({ level, children }) {
  const size = 76;
  const stroke = 7;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.min(100, Math.max(0, level)) / 100);

  return (
    <div className="relative flex size-[76px] items-center justify-center">
      <svg viewBox={`0 0 ${size} ${size}`} className="size-full -rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--border)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--component-accent)"
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[var(--text-primary)]">
        {children}
      </div>
    </div>
  );
}

/**
 * AnimataBatteryLevel — 2x2 device charge grid with radial progress rings and centered icons.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataBatteryLevel({ items = DEFAULT_ITEMS, className = '' }) {
  return (
    <div
      className={cn(
        'grid size-52 grid-cols-2 grid-rows-2 place-items-center rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-md',
        className,
      )}
    >
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <MiniRing level={item.level} key={`${item.label ?? index}`}>
            <Icon size={20} strokeWidth={2} aria-label={`${item.label ?? 'Device'} ${item.level}%`} />
          </MiniRing>
        );
      })}
    </div>
  );
}
