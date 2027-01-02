import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * KokonutExtrudedText — layered 3D-extruded display typography that shifts shadow depth on pointer hover.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutExtrudedText({
  text = 'FLAWIK',
  as: Tag = 'div',
  depth = 10,
  className = '',
  ...props
}) {
  const [offset, setOffset] = useState({ x: 1, y: 1 });
  const reduceMotion = useReducedMotion();
  const layers = Math.min(16, Math.max(4, depth));

  const shadows = Array.from({ length: layers }, (_, i) => {
    const step = i + 1;
    const dx = (offset.x * step * 0.75).toFixed(2);
    const dy = (offset.y * step * 0.75).toFixed(2);
    const isEdge = i === layers - 1;
    return `${dx}px ${dy}px 0 ${isEdge ? 'var(--component-accent, #007aff)' : 'var(--border-strong)'}`;
  }).join(', ');

  return (
    <Tag
      onPointerMove={(e) => {
        if (reduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setOffset({ x: nx * 1.4, y: ny * 1.4 });
      }}
      onPointerLeave={() => setOffset({ x: 1, y: 1 })}
      style={{ textShadow: shadows }}
      className={`cursor-default select-none text-[40px] font-semibold tracking-tight text-[var(--text-primary)] transition-[text-shadow] duration-150 ${className}`}
      {...props}
    >
      {text}
    </Tag>
  );
}
