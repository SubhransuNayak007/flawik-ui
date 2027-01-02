import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const ITEMS = [
  { id: 'miso', name: 'Miso', role: 'Shelf Archivist' },
  { id: 'biscuit', name: 'Biscuit', role: 'Sunbeam Scout' },
  { id: 'nori', name: 'Nori', role: 'Box Engineer' },
  { id: 'tuna', name: 'Tuna', role: 'Night Guard' },
];

export default function RbChromaGrid({ items = ITEMS, className = '' }) {
  const reduced = useReducedMotion();
  const gridRef = useRef(null);
  const [spot, setSpot] = useState({ x: -999, y: -999 });

  const handleMove = (e) => {
    if (reduced || !gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={gridRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setSpot({ x: -999, y: -999 })}
      className={`relative grid grid-cols-2 gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--sunken)] p-4 ${className}`}
      style={{
        backgroundImage: `radial-gradient(220px circle at ${spot.x}px ${spot.y}px, rgba(0, 122, 255, 0.14), transparent 70%)`,
      }}
    >
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
        >
          <p className="text-[15px] font-semibold text-[var(--text-primary)]">{item.name}</p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{item.role}</p>
        </div>
      ))}
    </div>
  );
}
