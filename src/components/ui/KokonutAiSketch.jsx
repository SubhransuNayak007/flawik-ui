import React, { useRef, useState } from 'react';
import { Eraser, PenTool, Send, Square } from 'lucide-react';

function pointsToPath(pts) {
  if (pts.length < 2) return '';
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    d += ` L ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
  }
  return d;
}

/**
 * KokonutAiSketch — interactive SVG sketchpad with freehand ink, box stamp, and build prompt submission.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiSketch({
  sendLabel = 'Build it',
  onSend,
  className = '',
}) {
  const [strokes, setStrokes] = useState([
    [[56, 84], [92, 42], [128, 84], [164, 42], [198, 84]],
  ]);
  const [tool, setTool] = useState('pen');
  const [built, setBuilt] = useState(false);
  const drawing = useRef(false);
  const svgRef = useRef(null);

  const getPos = (e) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return [0, 0];
    return [e.clientX - rect.left, e.clientY - rect.top];
  };

  const onPointerDown = (e) => {
    setBuilt(false);
    const [x, y] = getPos(e);
    if (tool === 'box') {
      setStrokes((prev) => [
        ...prev,
        [[x - 24, y - 16], [x + 24, y - 16], [x + 24, y + 16], [x - 24, y + 16], [x - 24, y - 16]],
      ]);
      return;
    }
    drawing.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setStrokes((prev) => [...prev, [[x, y]]]);
  };

  const onPointerMove = (e) => {
    if (!drawing.current) return;
    const pt = getPos(e);
    setStrokes((prev) => {
      const next = [...prev];
      next[next.length - 1] = [...next[next.length - 1], pt];
      return next;
    });
  };

  return (
    <div className={`w-full max-w-[340px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTool('pen')}
            aria-label="Pen tool"
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg ${
              tool === 'pen' ? 'bg-[var(--accent)] text-[var(--accent-contrast)]' : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)]'
            }`}
          >
            <PenTool className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setTool('box')}
            aria-label="Box stamp"
            className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg ${
              tool === 'box' ? 'bg-[var(--accent)] text-[var(--accent-contrast)]' : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)]'
            }`}
          >
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setStrokes([]);
              setBuilt(false);
            }}
            aria-label="Clear sketch"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--sunken)]"
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setBuilt(true);
            onSend?.(strokes);
          }}
          className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--component-accent-fill,#0071eb)] px-2.5 text-[11px] font-semibold text-white"
        >
          <Send className="h-3 w-3" aria-hidden="true" />
          {built ? 'Queued' : sendLabel}
        </button>
      </div>

      <svg
        ref={svgRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => {
          drawing.current = false;
        }}
        className="h-[150px] w-full cursor-crosshair touch-none bg-[var(--sunken)]"
      >
        {strokes.map((pts, i) => (
          <path
            key={i}
            d={pointsToPath(pts)}
            fill="none"
            stroke="var(--text-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </div>
  );
}
