import React from 'react';
import RbImageTrail from './RbImageTrail';

const makeCard = (bg, accent, label) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 220">
      <rect width="240" height="220" fill="${bg}"/>
      <circle cx="120" cy="96" r="46" fill="none" stroke="${accent}" stroke-width="3"/>
      <text x="120" y="102" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="600" fill="${accent}">${label}</text>
      <text x="120" y="176" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#737373">flawik library</text>
    </svg>`
  )}`;

const ITEMS = [
  makeCard('#171717', '#FAFAFA', 'MISO'),
  makeCard('#F5F5F5', '#007AFF', 'NORI'),
  makeCard('#262626', '#D4D4D4', 'PEPPER'),
  makeCard('#FFFFFF', '#0A0A0A', 'CLOVER'),
  makeCard('#0A0A0A', '#007AFF', 'BISCUIT'),
  makeCard('#E5E5E5', '#171717', 'TOAST'),
];

export default function RbImageTrailShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[460px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-sm font-semibold text-[var(--text-primary)]">Move pointer across stage</p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">GSAP velocity-driven card trail</p>
        </div>
        <RbImageTrail items={ITEMS} size={96} threshold={48} lifetime={0.55} />
      </div>
    </div>
  );
}
