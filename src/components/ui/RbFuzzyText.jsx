import React, { useCallback, useRef } from 'react';
import RbCanvasStage from './RbCanvasStage';

export default function RbFuzzyText({
  text = 'PURR',
  fontSize = 52,
  intensity = 0.28,
  hoverIntensity = 0.65,
  className = '',
}) {
  const offscreenRef = useRef(null);
  const lastTextRef = useRef('');

  const onDraw = useCallback(
    (ctx, { width, height, time, reducedMotion, pointer }) => {
      if (!offscreenRef.current || lastTextRef.current !== `${text}-${fontSize}`) {
        const off = document.createElement('canvas');
        off.width = Math.max(1, Math.floor(width));
        off.height = Math.max(1, Math.floor(height));
        const octx = off.getContext('2d');
        if (octx) {
          const isDark =
            document.documentElement.dataset.theme === 'dark' ||
            document.documentElement.classList.contains('dark');
          octx.clearRect(0, 0, off.width, off.height);
          octx.fillStyle = isDark ? '#FAFAFA' : '#0A0A0A';
          octx.font = `600 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
          octx.textAlign = 'center';
          octx.textBaseline = 'middle';
          octx.fillText(text, off.width / 2, off.height / 2);
        }
        offscreenRef.current = off;
        lastTextRef.current = `${text}-${fontSize}`;
      }

      const src = offscreenRef.current;
      ctx.clearRect(0, 0, width, height);
      if (!src) return;

      const amt = reducedMotion ? 0 : pointer.active ? hoverIntensity : intensity;
      const sliceH = 2;
      for (let y = 0; y < height; y += sliceH) {
        const wave = Math.sin(y * 0.35 + time * 14) * amt * 10;
        const jitter = Math.cos(y * 0.9 - time * 21) * amt * 4;
        ctx.drawImage(src, 0, y, width, sliceH, wave + jitter, y, width, sliceH);
      }
    },
    [fontSize, hoverIntensity, intensity, text]
  );

  return (
    <RbCanvasStage
      onDraw={onDraw}
      ariaLabel={text}
      className={`h-[120px] w-full ${className}`}
    />
  );
}
