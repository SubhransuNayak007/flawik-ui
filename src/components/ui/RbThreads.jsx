import React, { useCallback } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbThreads({ count = 12, className = '' }) {
  const onDraw = useCallback(
    (ctx, { width, height, time, pointer }) => {
      ctx.clearRect(0, 0, width, height);
      const pull = pointer.active ? (pointer.y - 0.5) * 44 : 0;

      for (let i = 0; i < count; i++) {
        const y0 = height * (0.2 + (i / count) * 0.6);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 10) {
          const nx = x / width;
          const y =
            y0 +
            Math.sin(nx * 6 + time * 1.4 + i * 0.35) * 18 * Math.sin(nx * Math.PI) +
            pull * Math.sin(nx * Math.PI);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 4 === 0 ? '#007AFF' : 'rgba(115, 115, 115, 0.28)';
        ctx.lineWidth = i % 4 === 0 ? 1.6 : 1;
        ctx.stroke();
      }
    },
    [count]
  );

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Flowing threads"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    />
  );
}
