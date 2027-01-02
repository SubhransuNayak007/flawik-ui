import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * KokonutShadowText — sundial-lit typography whose cast shadow stretches opposite the pointer.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutShadowText({
  children = 'MOON CAT',
  as: Tag = 'p',
  interactive = true,
  className = '',
  ...props
}) {
  const [light, setLight] = useState({ x: -0.6, y: -0.7 });
  const reduceMotion = useReducedMotion();

  const sx = (-light.x * 14).toFixed(1);
  const sy = (-light.y * 14).toFixed(1);
  const shadow = `${sx}px ${sy}px 0 var(--border-strong), ${(Number(sx) * 1.8).toFixed(1)}px ${(Number(sy) * 1.8).toFixed(1)}px 12px rgba(0,0,0,0.16)`;

  return (
    <div
      onPointerMove={(e) => {
        if (!interactive || reduceMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setLight({ x, y });
      }}
      onPointerLeave={() => setLight({ x: -0.6, y: -0.7 })}
      className="flex items-center justify-center p-6"
    >
      <Tag
        style={{ textShadow: shadow }}
        className={`select-none text-[36px] font-semibold tracking-tight text-[var(--text-primary)] transition-[text-shadow] duration-100 ${className}`}
        {...props}
      >
        {children}
      </Tag>
    </div>
  );
}
