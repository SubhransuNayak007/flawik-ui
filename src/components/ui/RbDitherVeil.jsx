import React, { useEffect, useRef } from 'react';

const BAYER_8 = [
  0, 32, 8, 40, 2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37,
  63, 31, 55, 23, 61, 29, 53, 21
];

const parseHex = (hex, fallback) => {
  const clean = String(hex || '').replace('#', '');
  const full = clean.length === 3 ? clean.replace(/./g, c => c + c) : clean;
  const n = parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(n)) return fallback;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const drawDefaultArtwork = (ctx, w, h) => {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0A0A0A');
  bg.addColorStop(0.55, '#1F1F1F');
  bg.addColorStop(1, '#3A3A3A');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Soft studio spotlight
  const spot = ctx.createRadialGradient(w * 0.5, h * 0.44, w * 0.04, w * 0.5, h * 0.46, w * 0.46);
  spot.addColorStop(0, 'rgba(255,255,255,0.42)');
  spot.addColorStop(0.55, 'rgba(255,255,255,0.1)');
  spot.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, w, h);

  // Minimalist geometric cat silhouette
  const cx = w * 0.5;
  const cy = h * 0.56;
  const s = Math.min(w, h) * 0.34;
  ctx.fillStyle = '#EAEAEA';
  ctx.beginPath();
  ctx.ellipse(cx, cy, s * 0.62, s * 0.52, 0, 0, Math.PI * 2);
  ctx.fill();

  // Left & right ears
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.55, cy - s * 0.16);
  ctx.lineTo(cx - s * 0.46, cy - s * 0.92);
  ctx.lineTo(cx - s * 0.08, cy - s * 0.46);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx + s * 0.55, cy - s * 0.16);
  ctx.lineTo(cx + s * 0.46, cy - s * 0.92);
  ctx.lineTo(cx + s * 0.08, cy - s * 0.46);
  ctx.closePath();
  ctx.fill();

  // Inner ear accents
  ctx.fillStyle = '#404040';
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.44, cy - s * 0.3);
  ctx.lineTo(cx - s * 0.38, cy - s * 0.72);
  ctx.lineTo(cx - s * 0.18, cy - s * 0.44);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx + s * 0.44, cy - s * 0.3);
  ctx.lineTo(cx + s * 0.38, cy - s * 0.72);
  ctx.lineTo(cx + s * 0.18, cy - s * 0.44);
  ctx.closePath();
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#0A0A0A';
  ctx.beginPath();
  ctx.ellipse(cx - s * 0.22, cy - s * 0.04, s * 0.075, s * 0.105, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + s * 0.22, cy - s * 0.04, s * 0.075, s * 0.105, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#007AFF';
  ctx.beginPath();
  ctx.arc(cx - s * 0.20, cy - s * 0.07, s * 0.032, 0, Math.PI * 2);
  ctx.arc(cx + s * 0.24, cy - s * 0.07, s * 0.032, 0, Math.PI * 2);
  ctx.fill();

  // Nose & whiskers
  ctx.fillStyle = '#262626';
  ctx.beginPath();
  ctx.moveTo(cx - s * 0.07, cy + s * 0.1);
  ctx.lineTo(cx + s * 0.07, cy + s * 0.1);
  ctx.lineTo(cx, cy + s * 0.18);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255,255,255,0.42)';
  ctx.lineWidth = Math.max(1.2, s * 0.02);
  [-1, 1].forEach(dir => {
    [-0.04, 0.06, 0.16].forEach(dy => {
      ctx.beginPath();
      ctx.moveTo(cx + dir * s * 0.36, cy + s * (0.1 + dy * 0.5));
      ctx.lineTo(cx + dir * s * 0.92, cy + s * (0.04 + dy));
      ctx.stroke();
    });
  });
};

export default function RbDitherVeil({
  src,
  pixelSize = 4,
  inkColor = '#0A0A0A',
  paperColor = '#F5F5F5',
  rimColor = '#007AFF',
  revealRadius = 72,
  clickBurst = true,
  reverse = false,
  className = '',
  style
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const settingsRef = useRef({ pixelSize, inkColor, paperColor, rimColor, revealRadius, clickBurst, reverse });

  useEffect(() => {
    settingsRef.current = { pixelSize, inkColor, paperColor, rimColor, revealRadius, clickBurst, reverse };
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const baseCanvas = document.createElement('canvas');
    const baseCtx = baseCanvas.getContext('2d', { willReadFrequently: true });
    const ditherCanvas = document.createElement('canvas');
    const ditherCtx = ditherCanvas.getContext('2d');
    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d');

    const pointer = { x: -999, y: -999, inside: false };
    const bursts = [];
    let image = null;
    let width = 1;
    let height = 1;
    let raf = 0;
    let last = 0;
    let visible = true;
    let dirtyBase = true;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const rebuildLayers = () => {
      if (!baseCtx || !ditherCtx || !maskCtx) return;
      const s = settingsRef.current;
      const w = Math.max(1, Math.round(width));
      const h = Math.max(1, Math.round(height));
      canvas.width = w;
      canvas.height = h;
      baseCanvas.width = w;
      baseCanvas.height = h;
      ditherCanvas.width = w;
      ditherCanvas.height = h;
      maskCanvas.width = w;
      maskCanvas.height = h;

      if (image) {
        const iw = image.naturalWidth || w;
        const ih = image.naturalHeight || h;
        const scale = Math.max(w / iw, h / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        baseCtx.drawImage(image, (w - dw) / 2, (h - dh) / 2, dw, dh);
      } else {
        drawDefaultArtwork(baseCtx, w, h);
      }

      const cell = Math.max(2, Math.round(s.pixelSize));
      const srcData = baseCtx.getImageData(0, 0, w, h).data;
      const out = ditherCtx.createImageData(w, h);
      const outData = out.data;
      const ink = parseHex(s.inkColor, [10, 10, 10]);
      const paper = parseHex(s.paperColor, [245, 245, 245]);

      for (let cy = 0; cy < h; cy += cell) {
        for (let cx = 0; cx < w; cx += cell) {
          const sx = Math.min(w - 1, cx + (cell >> 1));
          const sy = Math.min(h - 1, cy + (cell >> 1));
          const si = (sy * w + sx) * 4;
          const lum = (0.2126 * srcData[si] + 0.7152 * srcData[si + 1] + 0.0722 * srcData[si + 2]) / 255;
          const by = Math.floor(cy / cell) & 7;
          const bx = Math.floor(cx / cell) & 7;
          const threshold = (BAYER_8[by * 8 + bx] + 0.5) / 64;
          const rgb = lum > threshold ? paper : ink;
          const my = Math.min(h, cy + cell);
          const mx = Math.min(w, cx + cell);
          for (let y = cy; y < my; y++) {
            for (let x = cx; x < mx; x++) {
              const oi = (y * w + x) * 4;
              outData[oi] = rgb[0];
              outData[oi + 1] = rgb[1];
              outData[oi + 2] = rgb[2];
              outData[oi + 3] = 255;
            }
          }
        }
      }
      ditherCtx.putImageData(out, 0, 0);
      dirtyBase = false;
    };

    const frame = now => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (dirtyBase) rebuildLayers();
      const s = settingsRef.current;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;

      // Decay reveal mask
      if (maskCtx) {
        maskCtx.globalCompositeOperation = 'destination-out';
        maskCtx.fillStyle = `rgba(0,0,0,${Math.min(1, dt * 1.45)})`;
        maskCtx.fillRect(0, 0, width, height);
        maskCtx.globalCompositeOperation = 'source-over';

        if (pointer.inside) {
          const grad = maskCtx.createRadialGradient(
            pointer.x,
            pointer.y,
            s.revealRadius * 0.15,
            pointer.x,
            pointer.y,
            s.revealRadius
          );
          grad.addColorStop(0, 'rgba(255,255,255,1)');
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          maskCtx.fillStyle = grad;
          maskCtx.beginPath();
          maskCtx.arc(pointer.x, pointer.y, s.revealRadius, 0, Math.PI * 2);
          maskCtx.fill();
        }

        for (let i = bursts.length - 1; i >= 0; i--) {
          const b = bursts[i];
          b.age += dt;
          if (b.age >= 0.85) {
            bursts.splice(i, 1);
            continue;
          }
          const k = b.age / 0.85;
          const rad = b.maxRadius * (1 - Math.pow(1 - k, 2.2));
          maskCtx.strokeStyle = `rgba(255,255,255,${(1 - k).toFixed(3)})`;
          maskCtx.lineWidth = Math.max(12, s.revealRadius * 0.65 * (1 - k * 0.6));
          maskCtx.beginPath();
          maskCtx.arc(b.x, b.y, rad, 0, Math.PI * 2);
          maskCtx.stroke();
        }
      }

      // Composite base + dithered veil
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(s.reverse ? baseCanvas : ditherCanvas, 0, 0);

      // Reveal layer masked via offscreen
      ctx.save();
      ctx.beginPath();
      const scratch = document.createElement('canvas');
      scratch.width = width;
      scratch.height = height;
      const sctx = scratch.getContext('2d');
      if (sctx) {
        sctx.drawImage(s.reverse ? ditherCanvas : baseCanvas, 0, 0);
        sctx.globalCompositeOperation = 'destination-in';
        sctx.drawImage(maskCanvas, 0, 0);
        ctx.drawImage(scratch, 0, 0);
      }
      ctx.restore();

      // Accent rim indicator on pointer
      if (pointer.inside) {
        const [rr, rg, rb] = parseHex(s.rimColor, [0, 122, 255]);
        ctx.strokeStyle = `rgba(${rr},${rg},${rb},0.45)`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, s.revealRadius * 0.92, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!reduceMotion && (pointer.inside || bursts.length > 0)) {
        raf = requestAnimationFrame(frame);
      }
    };

    const wake = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const onMove = e => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
      wake();
    };

    const onLeave = () => {
      pointer.inside = false;
      wake();
    };

    const onDown = e => {
      if (!settingsRef.current.clickBurst || reduceMotion) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      bursts.push({
        x,
        y,
        age: 0,
        maxRadius: Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 24
      });
      wake();
    };

    if (src) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.decoding = 'async';
      img.onload = () => {
        image = img;
        dirtyBase = true;
        wake();
      };
      img.src = src;
    }

    const ro = new ResizeObserver(() => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      dirtyBase = true;
      wake();
    });
    ro.observe(container);

    const io = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      }
    });
    io.observe(container);

    container.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerleave', onLeave);
    container.addEventListener('pointerdown', onDown, { passive: true });
    width = Math.max(1, container.clientWidth);
    height = Math.max(1, container.clientHeight);
    wake();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
      container.removeEventListener('pointerdown', onDown);
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden select-none ${className}`.trim()}
      style={style}
      role="img"
      aria-label="Interactive dithered image veil"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
