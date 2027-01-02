import React, { useCallback } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbMetallicPaint({
  label = 'FLAWIK',
  className = '',
}) {
  const onDraw = useCallback(
    (ctx, { width, height, time, pointer }) => {
      ctx.clearRect(0, 0, width, height);
      const px = pointer.active ? pointer.x : 0.5 + Math.sin(time * 0.8) * 0.25;
      const py = pointer.active ? pointer.y : 0.5 + Math.cos(time * 0.6) * 0.2;

      const grad = ctx.createLinearGradient(
        width * (px - 0.5),
        height * (py - 0.5),
        width * (px + 0.5),
        height * (py + 0.5)
      );
      grad.addColorStop(0, '#171717');
      grad.addColorStop(0.32, '#A3A3A3');
      grad.addColorStop(0.5, '#FFFFFF');
      grad.addColorStop(0.68, '#525252');
      grad.addColorStop(1, '#0A0A0A');

      ctx.save();
      ctx.fillStyle = grad;
      ctx.font = '700 44px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, width / 2, height / 2);

      // Subtle specular rim
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 1;
      ctx.strokeText(label, width / 2, height / 2);
      ctx.restore();
    },
    [label]
  );

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel={`${label} metallic emblem`}
      className={`h-[148px] w-full rounded-[24px] border border-[var(--border)] bg-[#0A0A0A] ${className}`}
    />
  );
}
