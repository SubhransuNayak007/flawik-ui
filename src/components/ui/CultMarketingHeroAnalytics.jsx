import React, { useState } from 'react';

const SERIES = [
  { label: '08:00', reads: 1420 },
  { label: '10:00', reads: 2850 },
  { label: '12:00', reads: 4120 },
  { label: '14:00', reads: 3690 },
  { label: '16:00', reads: 5410 },
  { label: '18:00', reads: 6280 },
  { label: '20:00', reads: 4980 },
];

const SOURCES = [
  { name: 'flawik.dev/cats', visitors: 3840 },
  { name: 'flawik.dev/tokens', visitors: 2190 },
  { name: 'flawik.dev/archive', visitors: 1460 },
];

/**
 * CultMarketingHeroAnalytics — monochrome + blue telemetry hero panel with interactive bar scrubber.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultMarketingHeroAnalytics({ className = '' }) {
  const [hovered, setHovered] = useState(null);
  const max = Math.max(...SERIES.map((d) => d.reads));
  const active = hovered !== null ? SERIES[hovered] : SERIES[SERIES.length - 2];

  return (
    <div
      className={`w-full max-w-[480px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-md ${className}`}
    >
      <div className="flex items-baseline justify-between gap-2 pb-4">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Library Telemetry</p>
          <p className="font-mono text-[11.5px] text-[var(--text-secondary)] tabular-nums">
            {active.label} · {active.reads.toLocaleString()} specimen views
          </p>
        </div>
        <span className="rounded-full bg-[var(--sunken)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--component-accent,#007AFF)]">
          Live
        </span>
      </div>

      <div
        className="flex h-36 items-end gap-2 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3"
        onMouseLeave={() => setHovered(null)}
      >
        {SERIES.map((bar, i) => {
          const pct = Math.round((bar.reads / max) * 100);
          const isHot = hovered === i || (hovered === null && i === SERIES.length - 2);
          return (
            <button
              key={bar.label}
              type="button"
              aria-label={`${bar.label}: ${bar.reads} views`}
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              className="group flex h-full flex-1 flex-col justify-end focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] rounded-md"
            >
              <div
                className={`w-full rounded-t-md transition-colors ${
                  isHot ? 'bg-[var(--component-accent,#007AFF)]' : 'bg-[var(--border-strong)]'
                }`}
                style={{ height: `${pct}%` }}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-4 divide-y divide-[var(--border)]">
        {SOURCES.map((s) => (
          <div key={s.name} className="flex items-center justify-between py-2 text-[12px]">
            <span className="font-mono text-[var(--text-primary)]">{s.name}</span>
            <span className="font-mono text-[var(--text-secondary)] tabular-nums">
              {s.visitors.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
