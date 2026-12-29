import React, { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

/**
 * SignaturePad — smooth HTML5 Canvas signature capture pad with crisp ink,
 * pointer events, and clear action. Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function SignaturePad({ className = '' }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const [hasInk, setHasInk] = useState(false);

  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvasRef.current.width,
      y: ((e.clientY - rect.top) / rect.height) * canvasRef.current.height,
    };
  };

  const onDown = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    canvas.setPointerCapture(e.pointerId);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    ctx.strokeStyle = isLight ? '#0A0A0A' : '#FAFAFA';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const onMove = (e) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    setHasInk(true);
  };

  const onUp = () => {
    drawingRef.current = false;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasInk(false);
  };

  return (
    <div className={`flex w-full max-w-[400px] flex-col gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between px-1">
        <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">Paw print sign-off</span>
        <button
          type="button"
          onClick={clear}
          disabled={!hasInk}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-semibold text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)] disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <RotateCcw className="h-3 w-3" /> Clear
        </button>
      </div>
      <div className="relative h-[160px] overflow-hidden rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--sunken)]">
        {!hasInk && (
          <span className="pointer-events-none absolute inset-0 grid place-items-center text-[12.5px] text-[var(--text-subtle)]">
            Sign here
          </span>
        )}
        <canvas
          ref={canvasRef}
          width={640}
          height={260}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          style={{ touchAction: 'none' }}
          className="h-full w-full cursor-crosshair"
        />
      </div>
    </div>
  );
}
