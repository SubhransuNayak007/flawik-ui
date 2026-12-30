import React from 'react';

/**
 * CultEdgeBlur — soft top/bottom masked backdrop-blur vignette over scrolling text.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultEdgeBlur() {
  return (
    <div className="relative h-44 w-full max-w-[320px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="space-y-3 p-5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
        <p className="font-semibold text-[var(--text-primary)]">Edge Blur Mask</p>
        <p>Top and bottom edges soften content gracefully without harsh hard-cut lines.</p>
        <p>Built with pure CSS mask-image gradients and backdrop-blur layers.</p>
        <p>Monochrome safe across both light and dark surface tokens.</p>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[var(--surface)] to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--surface)] to-transparent" />
    </div>
  );
}
