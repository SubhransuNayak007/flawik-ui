import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function RbTiltedCard({
  title = 'Pebble',
  subtitle = '3D Tilt Specimen',
  maxTilt = 14,
  className = '',
}) {
  const reduced = useReducedMotion();
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, scale: 1 });

  const handleMove = (e) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      scale: 1.03,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, scale: 1 })}
      className={`flex h-[196px] w-full max-w-[300px] flex-col justify-between rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-md)] transition-transform duration-150 ease-out ${className}`}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(${tilt.scale})`,
      }}
    >
      <span className="w-fit rounded-full bg-[var(--sunken)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
        3D Tilt
      </span>
      <div>
        <p className="text-[18px] font-semibold text-[var(--text-primary)]">{title}</p>
        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{subtitle}</p>
      </div>
    </div>
  );
}
