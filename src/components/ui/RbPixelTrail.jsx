import React, { useCallback, useRef } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbPixelTrail({ pixelSize = 18, className = '' }) {
  const cellsRef = useRef(new Map());

  const onDraw = useCallback(
    (ctx, { width, height, pointer, dt, reducedMotion }) => {
      ctx.clearRect(0, 0, width, height);
      const map = cellsRef.current;

      if (pointer.active && !reducedMotion) {
        const col = Math.floor(pointer.px / pixelSize);
        const row = Math.floor(pointer.py / pixelSize);
        map.set(`${col},${row}`, 1);
      }

      for (const [key, alpha] of map.entries()) {
        const next = alpha - dt * 1.4;
        if (next <= 0) {
          map.delete(key);
          continue;
        }
        map.set(key, next);
        const [c, r] = key.split(',').map(Number);
        ctx.fillStyle = `rgba(0, 122, 255, ${(next * 0.55).toFixed(3)})`;
        ctx.fillRect(c * pixelSize + 1, r * pixelSize + 1, pixelSize - 2, pixelSize - 2);
      }
    },
    [pixelSize]
  );

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Pixel trail canvas"
      className={`h-[180px] w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div className="pointer-events-none flex h-full w-full items-center justify-center text-[13px] text-[var(--text-subtle)]">
        Glide pointer to light up pixels
      </div>
    </RbCanvasStage>
  );
}
