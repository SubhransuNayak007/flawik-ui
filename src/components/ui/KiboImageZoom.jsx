import React, { useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';

/**
 * KiboImageZoom — interactive zoomable media specimen toggling fullscreen scale state.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboImageZoom() {
  const [zoom, setZoom] = useState(1);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex h-40 w-[300px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]">
        <div
          style={{ transform: `scale(${zoom})` }}
          className="flex h-20 w-40 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-md transition-transform duration-300"
        >
          Specimen {zoom}x
        </div>
      </div>
      <button
        type="button"
        onClick={() => setZoom((z) => (z === 1 ? 1.45 : 1))}
        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]"
      >
        {zoom === 1 ? <Maximize2 className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" /> : <Minimize2 className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />}
        {zoom === 1 ? 'Zoom in' : 'Reset'}
      </button>
    </div>
  );
}
