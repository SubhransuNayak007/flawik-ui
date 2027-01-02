import React, { useCallback } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbShapeGrid({ shape = 'circle', spacing = 30, className = '' }) {
  const onDraw = useCallback(
    (ctx, { width, height, pointer }) => {
      ctx.clearRect(0, 0, width, height);
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c + 0.5) * spacing;
          const y = (r + 0.5) * spacing;
          const d = pointer.active ? Math.hypot(x - pointer.px, y - pointer.py) : 999;
          const near = d < 85;
          const radius = near ? 6 : 3;

          ctx.beginPath();
          if (shape === 'square') {
            ctx.rect(x - radius, y - radius, radius * 2, radius * 2);
          } else {
            ctx.arc(x, y, radius, 0, Math.PI * 2);
          }
          ctx.fillStyle = near ? '#007AFF' : 'rgba(115, 115, 115, 0.32)';
          ctx.fill();
        }
      }
    },
    [shape, spacing]
  );

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Interactive shape grid"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    />
  );
}
