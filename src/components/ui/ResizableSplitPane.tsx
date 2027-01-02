import React, { useRef, useState } from 'react';

export default function ResizableSplitPane() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState(42);
  const draggingRef = useRef(false);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !containerRef.current) return;
    const r = containerRef.current.getBoundingClientRect();
    const pct = ((e.clientX - r.left) / r.width) * 100;
    setRatio(Math.min(75, Math.max(25, pct)));
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={onPointerMove}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      className="flex h-52 w-full max-w-xl select-none overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
    >
      <div style={{ width: `${ratio}%` }} className="flex flex-col justify-between bg-[var(--elevated)] p-4 min-w-0">
        <span className="text-[11px] font-semibold text-[var(--text-subtle)]">Explorer</span>
        <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">
          Cat Docs ({Math.round(ratio)}%)
        </p>
      </div>

      <button
        type="button"
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize split panels"
        aria-valuemin={25}
        aria-valuemax={75}
        aria-valuenow={Math.round(ratio)}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          draggingRef.current = true;
        }}
        onDoubleClick={() => setRatio(50)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setRatio((r) => Math.max(25, r - 5));
          if (e.key === 'ArrowRight') setRatio((r) => Math.min(75, r + 5));
        }}
        className="group flex w-3 shrink-0 cursor-col-resize items-center justify-center border-x border-[var(--border)] bg-[var(--surface)] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <span className="h-8 w-1 rounded-full bg-[var(--border-strong)] transition-colors group-hover:bg-[var(--component-accent,#007aff)]" />
      </button>

      <div className="flex flex-1 flex-col justify-between p-4 min-w-0">
        <span className="text-[11px] font-semibold text-[var(--text-subtle)]">Preview</span>
        <p className="truncate text-[13px] text-[var(--text-secondary)]">
          Drag the divider or press arrows. Double-click to reset ({Math.round(100 - ratio)}%).
        </p>
      </div>
    </div>
  );
}
