import React, { useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';

/**
 * FumaImageZoom — click-to-zoom inline documentation figure frame.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaImageZoom() {
  const [zoomed, setZoomed] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setZoomed((z) => !z)}
      className="relative flex h-40 w-[280px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
    >
      <div className={`text-center transition-transform duration-300 ${zoomed ? 'scale-125' : 'scale-100'}`}>
        <p className="font-mono text-[11px] font-semibold text-[var(--component-accent)]">Figure 1.0</p>
        <p className="mt-1 text-[16px] font-semibold text-[var(--text-primary)]">Token Hierarchy</p>
      </div>
      <span className="absolute bottom-2.5 right-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1.5 text-[var(--text-primary)]">
        {zoomed ? <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" /> : <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />}
      </span>
    </button>
  );
}
