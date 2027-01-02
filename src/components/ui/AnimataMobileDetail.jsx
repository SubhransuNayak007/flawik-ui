import React from 'react';
import { BatteryMedium, Cpu, Database, Volume1 } from 'lucide-react';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_METRICS = [
  { label: 'Battery', value: 25, max: 100, icon: BatteryMedium },
  { label: 'Volume', value: 50, max: 100, icon: Volume1 },
  { label: 'RAM', value: 75, max: 100, icon: Cpu },
  { label: 'Storage', value: 90, max: 100, icon: Database },
];

/**
 * AnimataMobileDetail — 2x2 vertical-fill telemetry tiles for device battery, volume, memory, and storage.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataMobileDetail({ metrics = DEFAULT_METRICS, className = '' }) {
  return (
    <div
      className={cn(
        'grid size-52 grid-cols-2 grid-rows-2 gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-md',
        className,
      )}
    >
      {metrics.map((bar) => {
        const percentage = Math.min(100, Math.max(0, (bar.value / bar.max) * 100));
        const Icon = bar.icon;

        return (
          <div
            key={`item-${bar.label}`}
            className="group/mobile relative flex flex-col-reverse overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]"
          >
            <div
              className="h-full w-full origin-bottom bg-[var(--component-accent-fill)]/18 transition-transform duration-300"
              style={{ transform: `scaleY(${percentage / 100})` }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {Icon && (
                <div className="absolute left-2 top-2 text-[var(--text-secondary)] transition-colors group-hover/mobile:text-[var(--component-accent)]">
                  <Icon size={13} aria-hidden="true" />
                </div>
              )}
              <p className="text-[12px] font-semibold leading-none text-[var(--text-primary)]">
                {bar.label}
              </p>
              <p className="mt-1 text-[12px] leading-none tabular-nums text-[var(--text-secondary)]">
                {percentage}%
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
