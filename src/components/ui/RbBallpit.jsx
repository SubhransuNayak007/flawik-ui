import React, { useCallback, useRef } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbBallpit({ count = 24, className = '' }) {
  const ballsRef = useRef(
    Array.from({ length: count }, (_, i) => ({
      x: 40 + ((i * 53) % 360),
      y: 30 + ((i * 37) % 120),
      vx: ((i % 2 === 0 ? 1 : -1) * (40 + (i % 5) * 14)),
      vy: ((i % 3 === 0 ? 1 : -1) * (35 + (i % 4) * 12)),
      r: 10 + (i % 4) * 4,
      accent: i % 5 === 0,
    }))
  );

  const onDraw = useCallback((ctx, { width, height, dt, pointer, reducedMotion }) => {
    ctx.clearRect(0, 0, width, height);
    const balls = ballsRef.current;

    for (const b of balls) {
      if (!reducedMotion) {
        if (pointer.active) {
          const dx = b.x - pointer.px;
          const dy = b.y - pointer.py;
          const dist = Math.hypot(dx, dy);
          if (dist < 85 && dist > 1) {
            b.vx += (dx / dist) * 280 * dt;
            b.vy += (dy / dist) * 280 * dt;
          }
        }
        b.vy += 120 * dt;
        b.vx *= 0.992;
        b.vy *= 0.992;
        b.x += b.vx * dt;
        b.y += b.vy * dt;

        if (b.x - b.r < 0) {
          b.x = b.r;
          b.vx = Math.abs(b.vx) * 0.88;
        } else if (b.x + b.r > width) {
          b.x = width - b.r;
          b.vx = -Math.abs(b.vx) * 0.88;
        }
        if (b.y - b.r < 0) {
          b.y = b.r;
          b.vy = Math.abs(b.vy) * 0.88;
        } else if (b.y + b.r > height) {
          b.y = height - b.r;
          b.vy = -Math.abs(b.vy) * 0.88;
        }
      }

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = b.accent ? '#007AFF' : 'rgba(115, 115, 115, 0.25)';
      ctx.fill();
      ctx.strokeStyle = b.accent ? '#0071EB' : 'rgba(115, 115, 115, 0.45)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }, []);

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Interactive ballpit"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    />
  );
}
