import React from "react";
import { radialArcPath } from "./smooth/polar-chart";

const SLICES = [
  { label: "Window ledge", value: 42 },
  { label: "Cardboard box", value: 28 },
  { label: "Bookshelf", value: 18 },
  { label: "Keyboard", value: 12 },
];

const SIZE = 220;
const HALF = SIZE / 2;
const OUTER = 94;
const TOTAL = SLICES.reduce((s, d) => s + d.value, 0);

const WEDGES = SLICES.reduce((acc, s, i) => {
  const prevEnd = i === 0 ? 0 : acc[i - 1].rawEnd;
  const sweep = (s.value / TOTAL) * 360;
  const r = 52 + (s.value / 42) * (OUTER - 52);
  acc.push({
    ...s,
    rawEnd: prevEnd + sweep,
    d: radialArcPath(30, r, prevEnd + 1, prevEnd + sweep - 1),
    fill:
      i === 0
        ? "var(--component-accent, #007aff)"
        : `color-mix(in srgb, var(--text-primary, #171717) ${82 - i * 20}%, transparent)`,
  });
  return acc;
}, []);

export default function SmoothPolarChartShowcase() {
  return (
    <div className="flex w-full max-w-[440px] flex-col items-center gap-4 rounded-2xl border border-[var(--border,#e5e5e5)] bg-[var(--surface,#fff)] p-5">
      <div className="flex w-full items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary,#171717)]">Library Nap Polar Chart</span>
        <span className="text-[11px] text-[var(--text-secondary,#525252)]">Hours share</span>
      </div>
      <svg viewBox={`-${HALF} -${HALF} ${SIZE} ${SIZE}`} className="h-[220px] w-[220px]" role="img" aria-label="Polar distribution of cat nap spots">
        {WEDGES.map((w) => (
          <path key={w.label} d={w.d} fill={w.fill} />
        ))}
      </svg>
      <div className="grid w-full grid-cols-2 gap-2 text-[12px]">
        {SLICES.map((s, i) => (
          <div key={s.label} className="flex items-center justify-between rounded-lg bg-[var(--sunken,#f5f5f5)] px-2.5 py-1.5">
            <span className={i === 0 ? "font-semibold text-[var(--component-accent,#007aff)]" : "text-[var(--text-secondary,#525252)]"}>{s.label}</span>
            <span className="tabular-nums font-medium text-[var(--text-primary,#171717)]">{s.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
