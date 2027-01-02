import React from 'react';
import RbStickerPeel from './RbStickerPeel';

export default function RbStickerPeelShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="relative h-64 w-full max-w-[440px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <RbStickerPeel width={156} finish="gloss" peelBackHoverPct={30} peelBackActivePct={46} />
        <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[11px] font-medium text-[var(--text-subtle)]">
          Hover corner to peel · drag and toss the cat sticker
        </p>
      </div>
    </div>
  );
}
