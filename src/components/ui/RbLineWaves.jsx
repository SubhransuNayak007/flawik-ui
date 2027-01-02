import React, { useCallback } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbLineWaves({ count = 10, className = '' }) {
  const onDraw = useCallback(
    (ctx, { width, height, time }) => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < count; i++) {
        ctx.beginPath();
        const amp = 10 + i * 2.2;
        for (let x = 0; x <= width; x += 8) {
          const y = height * 0.5 + Math.sin(x * 0.018 + time * 1.5 + i * 0.3) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i === count - 1 ? '#007AFF' : 'rgba(115, 115, 115, 0.25)';
        ctx.lineWidth = i === count - 1 ? 2 : 1;
        ctx.stroke();
      }
    },
    [count]
  );

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Harmonic line waves"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    />
  );
}
