import React, { useMemo, useState } from 'react';

const METRICS = {
  reads: { label: 'Reads', seed: 3, unit: 'views' },
  naps: { label: 'Naps', seed: 7, unit: 'mins' },
  edits: { label: 'Edits', seed: 11, unit: 'commits' },
};

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultHeroHeatmap — interactive 12x7 monochrome + blue activity matrix with
 * metric switcher, hover cell inspector, and intensity threshold styling.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultHeroHeatmap({ className = '' }) {
  const [metric, setMetric] = useState('reads');
  const [hovered, setHovered] = useState(null);

  const cells = useMemo(() => {
    const s = METRICS[metric].seed;
    return Array.from({ length: 84 }, (_, i) => {
      const v = Math.abs(Math.round(Math.sin(i * 0.63 + s) * 2.5 + Math.cos(i * 0.31 - s) * 2 + 2.2));
      return Math.min(4, Math.max(0, v));
    });
  }, [metric]);

  const total = cells.reduce((a, b) => a + b * 4, 0);
  const activeIdx = hovered !== null ? hovered : 71;
  const activeVal = cells[activeIdx] * 4;

  const toneClass = (level) => {
    if (level === 0) return 'bg-[var(--sunken)]';
    if (level === 1) return 'bg-[var(--component-accent)]/20';
    if (level === 2) return 'bg-[var(--component-accent)]/42';
    if (level === 3) return 'bg-[var(--component-accent)]/70';
    return 'bg-[var(--component-accent)]';
  };

  return (
    <div className={`w-full max-w-[440px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-2 pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Activity Heatmap</p>
          <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            {hovered !== null
              ? `Day ${hovered + 1}: ${activeVal} ${METRICS[metric].unit}`
              : `${total} ${METRICS[metric].unit} across 12 weeks`}
          </p>
        </div>
        <div className="flex rounded-xl bg-[var(--sunken)] p-0.5">
          {Object.entries(METRICS).map(([k, m]) => (
            <button
              key={k}
              type="button"
              aria-pressed={metric === k}
              onClick={() => { setMetric(k); setHovered(null); }}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                metric === k ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="grid grid-cols-12 gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3"
        onMouseLeave={() => setHovered(null)}
      >
        {cells.map((lvl, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Day ${idx + 1}: ${lvl * 4} ${METRICS[metric].unit}`}
            onMouseEnter={() => setHovered(idx)}
            onFocus={() => setHovered(idx)}
            className={`aspect-square rounded-[5px] transition-transform ${toneClass(lvl)} ${
              hovered === idx ? 'scale-110 ring-2 ring-[var(--text-primary)]' : ''
            } ${FOCUS}`}
          />
        ))}
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-[var(--text-subtle)]">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((lvl) => (
          <span key={lvl} aria-hidden="true" className={`h-2.5 w-2.5 rounded-[3px] ${toneClass(lvl)}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
