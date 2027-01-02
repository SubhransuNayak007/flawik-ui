import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function RbReflectiveCard({
  title = 'Tuna',
  subtitle = 'Night Shift Watcher',
  className = '',
}) {
  const reduced = useReducedMotion();
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100,
      y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className={`relative flex h-[196px] w-full max-w-[320px] flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)] p-5 ${className}`}
      style={{
        backgroundImage: spot.active
          ? `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.28), transparent 65%)`
          : undefined,
      }}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold text-[var(--text-subtle)]">SPECULAR 01</span>
        <span className="h-2 w-2 rounded-full bg-[var(--component-accent,#007aff)]" />
      </div>
      <div>
        <p className="text-[18px] font-semibold text-[var(--text-primary)]">{title}</p>
        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{subtitle}</p>
      </div>
    </div>
  );
}
