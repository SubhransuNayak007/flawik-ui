// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useRef, useState } from 'react';
import { cn } from './lw/cn';

export function Resizable({ className }: { className?: string }) {
  const [split, setSplit] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const onMove = (clientX: number) => {
    const el = containerRef.current;
    if (!el || !dragging.current) return;
    const r = el.getBoundingClientRect();
    const pct = ((clientX - r.left) / Math.max(1, r.width)) * 100;
    setSplit(Math.max(22, Math.min(78, pct)));
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => onMove(e.clientX)}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerLeave={() => {
        dragging.current = false;
      }}
      className={cn(
        'flex h-[170px] w-full max-w-[440px] select-none overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]',
        className
      )}
    >
      <div className="flex flex-col justify-between p-4" style={{ width: `${split}%` }}>
        <span className="font-mono text-[11px] text-[var(--text-subtle)]">Index</span>
        <p className="text-[13px] font-semibold text-[var(--text-primary)]">{Math.round(split)}%</p>
      </div>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-valuenow={Math.round(split)}
        tabIndex={0}
        onPointerDown={() => {
          dragging.current = true;
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setSplit((s) => Math.max(22, s - 4));
          if (e.key === 'ArrowRight') setSplit((s) => Math.min(78, s + 4));
        }}
        className="relative w-2 cursor-col-resize bg-[var(--sunken)] hover:bg-[var(--component-accent-fill)]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]"
      >
        <span className="absolute left-1/2 top-1/2 h-8 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--border-strong)]" />
      </div>
      <div className="flex flex-1 flex-col justify-between p-4">
        <span className="font-mono text-[11px] text-[var(--text-subtle)]">Preview</span>
        <p className="text-[13px] font-semibold text-[var(--text-primary)]">{Math.round(100 - split)}%</p>
      </div>
    </div>
  );
}

export default Resizable;
