import React, { useCallback } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbGridDistortion({ spacing = 24, className = '' }) {
  const onDraw = useCallback(
    (ctx, { width, height, time, pointer, reducedMotion }) => {
      ctx.clearRect(0, 0, width, height);
      const px = pointer.active ? pointer.px : width * 0.5;
      const py = pointer.active ? pointer.py : height * 0.5;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      const distort = (x, y) => {
        if (reducedMotion) return [x, y];
        const dx = x - px;
        const dy = y - py;
        const d = Math.hypot(dx, dy);
        const push = Math.exp(-d / 90) * 18;
        const wave = Math.sin(time * 2 + d * 0.04) * 3;
        const angle = Math.atan2(dy, dx);
        return [x + Math.cos(angle) * (push + wave), y + Math.sin(angle) * (push + wave)];
      };

      ctx.strokeStyle = 'rgba(115, 115, 115, 0.3)';
      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const [x, y] = distort(c * spacing, r * spacing);
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      for (let c = 0; c < cols; c++) {
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const [x, y] = distort(c * spacing, r * spacing);
          if (r === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    },
    [spacing]
  );

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Pointer grid distortion"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    />
  );
}
