import React, { useCallback, useRef } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbSplashCursor({ className = '' }) {
  const dropsRef = useRef([]);

  const onDraw = useCallback((ctx, { width, height, pointer, dt, reducedMotion }) => {
    ctx.clearRect(0, 0, width, height);
    const drops = dropsRef.current;

    if (pointer.active && !reducedMotion && (Math.abs(pointer.vx) + Math.abs(pointer.vy) > 1.5 || pointer.down)) {
      for (let i = 0; i < 2; i++) {
        drops.push({
          x: pointer.px,
          y: pointer.py,
          vx: (Math.random() - 0.5) * 90 + pointer.vx * 3,
          vy: (Math.random() - 0.5) * 90 + pointer.vy * 3,
          r: 8 + Math.random() * 14,
          life: 1,
          accent: i === 0,
        });
      }
      if (drops.length > 70) drops.splice(0, drops.length - 70);
    }

    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.vx *= 0.94;
      d.vy *= 0.94;
      d.r += 22 * dt;
      d.life -= 1.15 * dt;
      if (d.life <= 0) {
        drops.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.accent
        ? `rgba(0, 122, 255, ${(d.life * 0.28).toFixed(3)})`
        : `rgba(115, 115, 115, ${(d.life * 0.18).toFixed(3)})`;
      ctx.fill();
    }
  }, []);

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Fluid splash cursor"
      className={`h-[190px] w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div className="pointer-events-none flex h-full w-full items-center justify-center text-[13px] text-[var(--text-subtle)]">
        Move or click to ripple ink
      </div>
    </RbCanvasStage>
  );
}
