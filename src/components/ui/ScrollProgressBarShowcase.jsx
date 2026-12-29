import React, { useRef } from 'react';
import ScrollProgressBar from './ScrollProgressBar';

export default function ScrollProgressBarShowcase() {
  const ref = useRef(null);
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-[340px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="bg-[var(--sunken)] p-2">
          <ScrollProgressBar containerRef={ref} />
        </div>
        <div ref={ref} className="h-44 overflow-y-auto p-4 text-[13px] leading-relaxed text-[var(--text-secondary)]">
          <p className="font-semibold text-[var(--text-primary)]">Flawik library handbook</p>
          <p className="mt-2">Scroll this card to drive the top blue progress rule using GPU scaleX transforms.</p>
          <p className="mt-3">Every component inside the catalog stays pure greyscale with one blue accent for active focus and progress.</p>
          <p className="mt-3">Motion honors prefers-reduced-motion automatically so interactions remain comfortable for every visitor.</p>
          <p className="mt-3">Cat patrol resumes at dusk once the sunlit cushion cools below nap temperature.</p>
          <p className="mt-3">End of handbook section.</p>
        </div>
      </div>
    </div>
  );
}
