import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function RbProfileCard({
  name = 'Miso',
  handle = '@miso.archivist',
  role = 'Senior Shelf Inspector',
  status = 'Napping on warm laptop',
  className = '',
}) {
  const reduced = useReducedMotion();
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })}
      className={`relative w-full max-w-[300px] rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-md)] transition-transform duration-200 ease-out ${className}`}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
        backgroundImage: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(0, 122, 255, 0.08), transparent 55%)`,
      }}
    >
      <div className="flex items-center gap-3.5">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--sunken)] text-[18px] font-semibold text-[var(--text-primary)]">
          {name.slice(0, 1)}
        </div>
        <div>
          <p className="text-[16px] font-semibold text-[var(--text-primary)]">{name}</p>
          <p className="text-[12px] text-[var(--text-subtle)]">{handle}</p>
        </div>
      </div>

      <p className="mt-4 text-[13px] font-medium text-[var(--text-primary)]">{role}</p>
      <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{status}</p>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-[12px]">
        <span className="font-medium text-[var(--text-secondary)]">Flawik Residency</span>
        <span className="font-semibold text-[var(--component-accent,#007aff)]">Active</span>
      </div>
    </div>
  );
}
