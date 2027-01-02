import React, { useCallback } from 'react';
import RbCanvasStage from './RbCanvasStage';

const GLYPHS = '01.:=*#+-';

export default function RbFaultyTerminal({ className = '' }) {
  const onDraw = useCallback((ctx, { width, height, time, reducedMotion }) => {
    ctx.fillStyle = '#0A0A0A';
    ctx.fillRect(0, 0, width, height);

    const cellW = 14;
    const cellH = 18;
    const cols = Math.ceil(width / cellW);
    const rows = Math.ceil(height / cellH);
    const t = reducedMotion ? 0 : Math.floor(time * 8);

    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hash = (r * 31 + c * 17 + t * 7) % 97;
        if (hash > 64) continue;
        const ch = GLYPHS[hash % GLYPHS.length];
        ctx.fillStyle = hash < 7 ? '#4DA3FF' : 'rgba(250, 250, 250, 0.42)';
        ctx.fillText(ch, c * cellW + cellW / 2, r * cellH + cellH / 2);
      }
    }
  }, []);

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel="Faulty terminal matrix"
      className={`h-[200px] w-full rounded-[24px] border border-[var(--border)] bg-[#0A0A0A] ${className}`}
    />
  );
}
