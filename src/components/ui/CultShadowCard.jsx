import React from 'react';

const PIXEL_ROWS = [
  ['#F5F5F5', '#E5E5E5', '#D4D4D4', '#E5E5E5', '#F5F5F5'],
  ['#E5E5E5', '#D4D4D4', '#007AFF', '#D4D4D4', '#E5E5E5'],
  ['#D4D4D4', '#007AFF', '#0071EB', '#007AFF', '#D4D4D4'],
  ['#E5E5E5', '#D4D4D4', '#007AFF', '#D4D4D4', '#E5E5E5'],
];

/**
 * CultShadowCard — crisp card with hard L-shaped 3D bevel extrusion and pixel-grid backdrop.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultShadowCard({
  title = 'Pixel Bevel Card',
  subtitle = 'Hard-edge 3D extrusion',
  className = '',
}) {
  return (
    <div className={`relative w-full max-w-[300px] overflow-hidden rounded-sm border border-[var(--border-strong)] bg-[var(--surface)] ${className}`}>
      <div className="grid grid-cols-5 gap-0 opacity-75" aria-hidden="true">
        {PIXEL_ROWS.flat().map((hex, i) => (
          <div key={i} className="h-6" style={{ backgroundColor: hex }} />
        ))}
      </div>
      <div className="p-4 pr-5 pb-5">
        <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">{title}</h3>
        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{subtitle}</p>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 bottom-0 w-2 bg-[var(--text-primary)]" />
        <div className="absolute right-0 bottom-0 left-0 h-2 bg-[var(--text-primary)]" />
      </div>
    </div>
  );
}
