import React, { useCallback } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbSquares({ squareSize = 32, className = '' }) {
  const onDraw = useCallback(
    (ctx, { width, height, time, pointer, reducedMotion }) => {
      ctx.clearRect(0, 0, width, height);
      const offset = reducedMotion ? 0 : (time * 18) % squareSize;
      const cols = Math.ceil(width / squareSize) + 2;
      const rows = Math.ceil(height / squareSize) + 2;

      for (let r = -1; r < rows; r++) {
        for (let c = -1; c < cols; c++) {
          const x = c * squareSize - offset;
          const y = r * squareSize - offset;
          const hovered =
            pointer.active &&
            pointer.px >= x &&
            pointer.px <= x + squareSize &&
            pointer.py >= y &&
            pointer.py <= y + squareSize;

          if (hovered) {
            ctx.fillStyle = 'rgba(0, 122, 255, 0.22)';
            ctx.fillRect(x, y, squareSize, squareSize);
          }
          ctx.strokeStyle = 'rgba(115, 115, 115, 0.2)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x, y, squareSize, squareSize);
        }
      }
    },
    [squareSize]
  );

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Moving square grid"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    />
  );
}
