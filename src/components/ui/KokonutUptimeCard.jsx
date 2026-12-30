import React, { useState } from 'react';
import { Check } from 'lucide-react';

const DAYS = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  pct: i === 12 ? 98.4 : i === 23 ? 99.1 : 100,
}));

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutUptimeCard — 30-day monochrome and blue SLA uptime strip with
 * interactive bar hover inspection and percentage summary.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutUptimeCard({ className = '' }) {
  const [hovered, setHovered] = useState(null);
  const avg = (DAYS.reduce((s, d) => s + d.pct, 0) / DAYS.length).toFixed(2);
  const info = hovered !== null ? DAYS[hovered] : null;

  return (
    <div className={`w-full max-w-[440px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between gap-2 pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Registry CDN</p>
          <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            {info ? `Day ${info.day}: ${info.pct.toFixed(1)}% uptime` : `${avg}% over last 30 days`}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--component-accent)]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--component-accent)]">
          <Check className="h-3 w-3" />
          Healthy
        </span>
      </div>

      <div
        className="flex h-10 items-stretch gap-[3px] rounded-xl border border-[var(--border)] bg-[var(--elevated)] p-1.5"
        onMouseLeave={() => setHovered(null)}
      >
        {DAYS.map((d, i) => (
          <button
            key={d.day}
            type="button"
            aria-label={`Day ${d.day}: ${d.pct}% uptime`}
            onMouseEnter={() => setHovered(i)}
            onFocus={() => setHovered(i)}
            className={`flex-1 rounded-[3px] transition-transform ${
              d.pct === 100 ? 'bg-[var(--component-accent)]' : 'bg-[var(--text-primary)]/55'
            } ${hovered === i ? 'scale-y-125' : ''} ${FOCUS}`}
          />
        ))}
      </div>

      <div className="mt-2 flex justify-between font-mono text-[10px] text-[var(--text-subtle)]">
        <span>30d ago</span>
        <span>Today</span>
      </div>
    </div>
  );
}
