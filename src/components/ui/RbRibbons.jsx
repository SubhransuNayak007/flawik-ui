import React, { useCallback, useRef } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbRibbons({ className = '' }) {
  const pointsRef = useRef([]);

  const onDraw = useCallback((ctx, { width, height, pointer, reducedMotion }) => {
    ctx.clearRect(0, 0, width, height);
    const pts = pointsRef.current;

    if (pointer.active && !reducedMotion) {
      pts.push({ x: pointer.px, y: pointer.py });
      if (pts.length > 28) pts.shift();
    } else if (pts.length > 0) {
      pts.shift();
    }

    if (pts.length < 2) return;

    for (let layer = 0; layer < 2; layer++) {
      ctx.beginPath();
      const offset = layer * 10 - 5;
      ctx.moveTo(pts[0].x + offset, pts[0].y + offset);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x + offset, pts[i].y + offset);
      }
      ctx.strokeStyle = layer === 0 ? '#007AFF' : 'rgba(115, 115, 115, 0.45)';
      ctx.lineWidth = layer === 0 ? 6 : 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
  }, []);

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Pointer ribbon trail"
      className={`h-[190px] w-full rounded-[24px] border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <div className="pointer-events-none flex h-full w-full items-center justify-center text-[13px] text-[var(--text-subtle)]">
        Sweep pointer to draw ribbons
      </div>
    </RbCanvasStage>
  );
}
