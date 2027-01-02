import React, { useCallback, useRef } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbGalaxy({ starCount = 90, className = '' }) {
  const starsRef = useRef(
    Array.from({ length: starCount }, (_, i) => ({
      angle: (i * 2.39996) % (Math.PI * 2),
      radius: 0.08 + ((i * 7) % 100) / 210,
      size: 1 + (i % 3) * 0.7,
      speed: 0.12 + (i % 5) * 0.03,
      accent: i % 9 === 0,
    }))
  );

  const onDraw = useCallback((ctx, { width, height, time, pointer }) => {
    ctx.fillStyle = '#0A0A0A';
    ctx.fillRect(0, 0, width, height);
    const cx = width * (pointer.active ? 0.5 + (pointer.x - 0.5) * 0.12 : 0.5);
    const cy = height * (pointer.active ? 0.5 + (pointer.y - 0.5) * 0.12 : 0.5);
    const scale = Math.min(width, height);

    for (const s of starsRef.current) {
      const a = s.angle + time * s.speed;
      const x = cx + Math.cos(a) * s.radius * scale;
      const y = cy + Math.sin(a) * s.radius * scale * 0.75;
      ctx.beginPath();
      ctx.arc(x, y, s.size, 0, Math.PI * 2);
      ctx.fillStyle = s.accent ? '#4DA3FF' : 'rgba(250, 250, 250, 0.75)';
      ctx.fill();
    }
  }, []);

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Starfield galaxy"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] bg-[#0A0A0A] ${className}`}
    />
  );
}
