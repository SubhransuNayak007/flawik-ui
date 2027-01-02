import React, { useId, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function RbDecayCard({
  title = 'Biscuit',
  subtitle = 'Paperweight Division',
  className = '',
}) {
  const filterId = useId();
  const reduced = useReducedMotion();
  const cardRef = useRef(null);
  const [scale, setScale] = useState(0);

  return (
    <div
      ref={cardRef}
      onPointerEnter={() => !reduced && setScale(18)}
      onPointerLeave={() => setScale(0)}
      className={`relative flex h-[190px] w-full max-w-[300px] items-end overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}
    >
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale={scale} />
          </filter>
        </defs>
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--sunken)]"
        style={{ filter: scale > 0 ? `url(#${filterId})` : 'none' }}
      />

      <div className="relative z-10">
        <p className="text-[18px] font-semibold text-[var(--text-primary)]">{title}</p>
        <p className="text-[12px] text-[var(--text-secondary)]">{subtitle}</p>
      </div>
    </div>
  );
}
