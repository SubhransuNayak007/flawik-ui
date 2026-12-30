import React, { useState } from 'react';

/**
 * CultTextureButton — crisp layered button combining inner top highlight and pressed travel.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultTextureButton() {
  const [n, setN] = useState(0);
  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={() => setN((v) => v + 1)}
        className="rounded-2xl border border-[var(--border-strong)] bg-[var(--sunken)] p-1 shadow-xs active:translate-y-[1px] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <span className="block rounded-xl bg-[var(--component-accent-fill)] px-5 py-2 text-[14px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
          Texture button
        </span>
      </button>
      <span className="text-[11px] text-[var(--text-secondary)]">Clicks: {n}</span>
    </div>
  );
}
