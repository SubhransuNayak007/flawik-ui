import React, { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutFocalPointPicker — drag/click focal crosshair controlling live crop
 * preview position and CSS object-position coordinates.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutFocalPointPicker({ className = '' }) {
  const [pos, setPos] = useState({ x: 62, y: 38 });
  const padRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromEvent = (e) => {
    const rect = padRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.round(Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.round(Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)));
    setPos({ x, y });
  };

  return (
    <div className={`w-full max-w-[420px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Focal Point Picker</p>
          <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            object-position: {pos.x}% {pos.y}%
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPos({ x: 50, y: 50 })}
          aria-label="Center focal point"
          className={`flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_104px] gap-3">
        <div
          ref={padRef}
          role="slider"
          tabIndex={0}
          aria-label="Focal point pad"
          aria-valuenow={pos.x}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setPos((p) => ({ ...p, x: Math.max(0, p.x - 5) }));
            if (e.key === 'ArrowRight') setPos((p) => ({ ...p, x: Math.min(100, p.x + 5) }));
            if (e.key === 'ArrowUp') setPos((p) => ({ ...p, y: Math.max(0, p.y - 5) }));
            if (e.key === 'ArrowDown') setPos((p) => ({ ...p, y: Math.min(100, p.y + 5) }));
          }}
          onPointerDown={(e) => {
            draggingRef.current = true;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            updateFromEvent(e);
          }}
          onPointerMove={(e) => { if (draggingRef.current) updateFromEvent(e); }}
          onPointerUp={() => { draggingRef.current = false; }}
          className={`relative h-[160px] cursor-crosshair select-none overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A] ${FOCUS}`}
          style={{ touchAction: 'none' }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: 'linear-gradient(to right, #404040 1px, transparent 1px), linear-gradient(to bottom, #404040 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              background: 'radial-gradient(circle, #4DA3FF 0%, transparent 72%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0071EB] shadow-lg"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2">
          <div className="relative h-[116px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[#171717]">
            <div
              aria-hidden="true"
              className="absolute h-[200%] w-[200%]"
              style={{
                background:
                  'radial-gradient(circle at 60% 40%, #4DA3FF 0%, #262626 38%, #0A0A0A 78%)',
                transform: `translate(${-pos.x * 0.5}%, ${-pos.y * 0.5}%)`,
              }}
            />
            <span className="absolute inset-x-1.5 bottom-1.5 rounded-md bg-[#0A0A0A]/75 px-1.5 py-0.5 text-center font-mono text-[10px] text-white">
              Crop
            </span>
          </div>
          <div className="rounded-xl bg-[var(--sunken)] px-2 py-1.5 text-center font-mono text-[10px] tabular-nums text-[var(--text-primary)]">
            {pos.x}% / {pos.y}%
          </div>
        </div>
      </div>
    </div>
  );
}
