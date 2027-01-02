import React, { useCallback } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbFloatingLines({ lineCount = 8, className = '' }) {
  const onDraw = useCallback(
    (ctx, { width, height, time, pointer }) => {
      ctx.clearRect(0, 0, width, height);
      const px = pointer.active ? (pointer.y - 0.5) * 32 : 0;

      for (let i = 0; i < lineCount; i++) {
        const yBase = ((i + 1) / (lineCount + 1)) * height;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 12) {
          const y =
            yBase +
            Math.sin(x * 0.014 + time * 1.1 + i * 0.7) * 14 +
            px * Math.sin((x / width) * Math.PI);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i === Math.floor(lineCount / 2) ? '#007AFF' : 'rgba(115, 115, 115, 0.32)';
        ctx.lineWidth = i === Math.floor(lineCount / 2) ? 2 : 1.25;
        ctx.stroke();
      }
    },
    [lineCount]
  );

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Floating wave lines"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    />
  );
}
