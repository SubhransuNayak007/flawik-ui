import React, { useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFocusCursor — interactive focus-lens aperture over an image that
 * sharpens the area around the pointer while softly blurring the periphery.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFocusCursor({
  children,
  className = '',
  src = '/images/cats/moon-cat.jpg',
  alt = 'Moonlight cat',
  radius = 0.24,
  paused = false,
  ...props
}) {
  const reduced = Boolean(useReducedMotion());
  const containerRef = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const clampedRadius = Math.round(Math.min(0.45, Math.max(0.09, radius)) * 100);

  const handleMove = (e) => {
    if (paused || reduced) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!(rect?.width && rect?.height)) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setPos({ x, y });
  };

  const mask = `radial-gradient(circle ${clampedRadius}% at ${pos.x}% ${pos.y}%, #000 65%, transparent 100%)`;

  return (
    <div
      {...props}
      ref={containerRef}
      onPointerMove={handleMove}
      className={cn('relative isolate overflow-hidden', className)}
    >
      <img
        alt={alt}
        src={src}
        draggable={false}
        className={cn(
          'absolute inset-0 -z-20 size-full object-cover',
          !reduced && 'scale-[1.03] blur-[6px] brightness-90',
        )}
      />
      {!reduced ? (
        <img
          alt=""
          aria-hidden="true"
          src={src}
          draggable={false}
          className="pointer-events-none absolute inset-0 -z-10 size-full object-cover"
          style={{ WebkitMaskImage: mask, maskImage: mask }}
        />
      ) : null}
      {children}
    </div>
  );
}
