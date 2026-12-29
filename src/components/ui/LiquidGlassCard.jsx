import React, { useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * LiquidGlassCard — a draggable liquid glass surface that bends light and
 * typography beneath it with an SVG turbulence displacement filter.
 * Adapted from rdev/liquid-glass-react (MIT) and bilalgursen/liquid-glass (MIT).
 */
export default function LiquidGlassCard({
  children,
  displacement = 28,
  blur = 8,
  draggable = true,
  className = '',
}) {
  const filterId = useId().replace(/:/g, '');
  const reduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const dragRef = useRef(null);

  const onPointerDown = (e) => {
    if (!draggable) return;
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX - pos.x,
      startY: e.clientY - pos.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current || dragRef.current.id !== e.pointerId) return;
    const nx = Math.max(-180, Math.min(180, e.clientX - dragRef.current.startX));
    const ny = Math.max(-100, Math.min(100, e.clientY - dragRef.current.startY));
    setPos({ x: nx, y: ny });
  };

  const onPointerUp = (e) => {
    if (dragRef.current?.id === e.pointerId) {
      dragRef.current = null;
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <>
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id={`lg-${filterId}`} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.014"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feGaussianBlur in="noise" stdDeviation="2.5" result="smoothNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="smoothNoise"
              scale={reduceMotion ? 0 : displacement}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <motion.div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onDoubleClick={() => setPos({ x: 0, y: 0 })}
        animate={{ x: pos.x, y: pos.y }}
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
        className={`relative select-none rounded-[26px] border border-[var(--border-strong)] p-5 shadow-[0_20px_48px_-20px_rgba(0,0,0,0.38)] ${
          draggable ? 'cursor-grab active:cursor-grabbing' : ''
        } ${className}`}
        style={{
          backdropFilter: `blur(${blur}px) saturate(1.2) url(#lg-${filterId})`,
          WebkitBackdropFilter: `blur(${blur}px) saturate(1.2)`,
          background: 'linear-gradient(145deg, color-mix(in srgb, var(--surface) 44%, transparent) 0%, color-mix(in srgb, var(--surface) 18%, transparent) 100%)',
          boxShadow: 'inset 0 1px 0 color-mix(in srgb, var(--text-primary) 28%, transparent), inset 0 -1px 0 color-mix(in srgb, var(--text-primary) 10%, transparent), 0 18px 40px -20px rgba(0,0,0,0.45)',
          touchAction: 'none',
        }}
      >
        {children}
      </motion.div>
    </>
  );
}
