import React, { useState } from 'react';
import SmoothFieldTrace from './SmoothFieldTrace';

export function SmoothFieldTraceShowcase() {
  const [targets, setTargets] = useState(['cat-name']);

  const toggle = (id) => {
    setTargets((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));
  };

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFieldTrace targets={targets} className="w-full max-w-[320px]">
        <div className="space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <div data-trace-target="cat-name" className="rounded-lg border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 text-xs">
            <span className="font-semibold text-[var(--text-primary)]">Cat Name</span>
            <p className="text-[var(--text-secondary)]">Miso</p>
          </div>
          <div data-trace-target="shelf-code" className="rounded-lg border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 text-xs">
            <span className="font-semibold text-[var(--text-primary)]">Shelf Code</span>
            <p className="text-[var(--text-secondary)]">A-04</p>
          </div>
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              data-trace-origin=""
              onClick={() => toggle('cat-name')}
              className="flex-1 cursor-pointer rounded-lg bg-[var(--component-accent-fill,#0071eb)] px-3 py-1.5 text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              Trace Name
            </button>
            <button
              type="button"
              onClick={() => toggle('shelf-code')}
              className="flex-1 cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              Trace Shelf
            </button>
          </div>
        </div>
      </SmoothFieldTrace>
    </div>
  );
}

export default SmoothFieldTraceShowcase;
