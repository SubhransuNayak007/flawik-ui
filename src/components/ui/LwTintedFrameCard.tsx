// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React from 'react';
export function LwTintedFrameCard() {
  return (
    <div className="w-full max-w-[300px] rounded-3xl border border-[var(--component-accent)]/30 bg-[var(--component-accent-fill)]/10 p-2">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <span className="font-mono text-[10px] text-[var(--component-accent)]">Framed Specimen</span>
        <p className="mt-1 text-[14px] font-semibold text-[var(--text-primary)]">Tinted outer matting</p>
        <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">Crisp monochrome interior inside a translucent accent bevel.</p>
      </div>
    </div>
  );
}
export default LwTintedFrameCard;
