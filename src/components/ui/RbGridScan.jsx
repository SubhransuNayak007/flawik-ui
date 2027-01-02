import React, { useCallback } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbGridScan({ className = '' }) {
  const onDraw = useCallback((ctx, { width, height, time, reducedMotion }) => {
    ctx.fillStyle = '#0A0A0A';
    ctx.fillRect(0, 0, width, height);

    const step = 28;
    ctx.strokeStyle = 'rgba(250, 250, 250, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const scanY = reducedMotion ? height * 0.5 : ((time * 90) % (height + 40)) - 20;
    const grad = ctx.createLinearGradient(0, scanY - 24, 0, scanY + 24);
    grad.addColorStop(0, 'rgba(77, 163, 255, 0)');
    grad.addColorStop(0.5, 'rgba(77, 163, 255, 0.45)');
    grad.addColorStop(1, 'rgba(77, 163, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, scanY - 24, width, 48);

    ctx.strokeStyle = '#4DA3FF';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, scanY);
    ctx.lineTo(width, scanY);
    ctx.stroke();
  }, []);

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Scanning grid overlay"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] bg-[#0A0A0A] ${className}`}
    />
  );
}
