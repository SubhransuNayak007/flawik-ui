import React, { useState } from 'react';

export interface InteractiveLensCardProps {
  zoom?: number;
  lensSize?: number;
  className?: string;
}

function DiagramContent() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[var(--surface)] p-6">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
          Grid Blueprint 12x8
        </span>
        <span className="text-[11px] text-[var(--text-subtle)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
          SCALE 1:1
        </span>
      </div>

      <svg viewBox="0 0 280 120" className="h-28 w-full" aria-hidden="true">
        {[20, 60, 100].map((y) => (
          <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="var(--border)" strokeWidth="1" />
        ))}
        {[40, 80, 120, 160, 200, 240].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="120" stroke="var(--border)" strokeWidth="1" />
        ))}
        <path
          d="M 10 96 C 60 88, 92 32, 140 50 C 188 68, 224 18, 270 28"
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="140" cy="50" r="5" fill="var(--component-accent,#007aff)" />
        <circle cx="270" cy="28" r="4" fill="var(--text-primary)" />
      </svg>

      <div className="flex items-end justify-between">
        <p className="text-[14px] font-semibold text-[var(--text-primary)]">Spring damping curve</p>
        <p className="text-[10px] text-[var(--text-secondary)]">stiffness 420 / damping 32</p>
      </div>
    </div>
  );
}

export default function InteractiveLensCard({
  zoom = 1.9,
  lensSize = 112,
  className = '',
}: InteractiveLensCardProps) {
  const [pos, setPos] = useState({ x: 160, y: 110, inside: false });

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, inside: true });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, inside: false }))}
      className={`relative h-56 w-full max-w-md cursor-crosshair overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] select-none ${className}`}
    >
      <DiagramContent />

      {pos.inside && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute overflow-hidden rounded-full border-2 border-[var(--component-accent,#007aff)] shadow-2xl"
          style={{
            width: lensSize,
            height: lensSize,
            left: pos.x - lensSize / 2,
            top: pos.y - lensSize / 2,
          }}
        >
          <div
            className="absolute left-0 top-0 h-56 w-[448px] max-w-none"
            style={{
              transform: `translate(${lensSize / 2 - pos.x * zoom}px, ${lensSize / 2 - pos.y * zoom}px) scale(${zoom})`,
              transformOrigin: 'top left',
            }}
          >
            <DiagramContent />
          </div>
        </div>
      )}
    </div>
  );
}
