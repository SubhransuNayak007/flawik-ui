import React, { useRef, useState } from 'react';
import RbScrollVelocity from './RbScrollVelocity';

export default function RbScrollVelocityShowcase() {
  const scrollRef = useRef(null);
  const [outline, setOutline] = useState(true);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <div
          ref={scrollRef}
          className="relative h-[220px] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] flex flex-col justify-center gap-3 text-[var(--text-primary)]"
        >
          <RbScrollVelocity
            scrollContainerRef={scrollRef}
            texts={['Quiet Library', 'Sleepy Cats']}
            velocity={55}
            fontSize={42}
            gap={28}
            outlineAlternate={outline}
            fadeEdges
            draggable
            pauseOnHover
          />
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {[
            { label: 'Outlined', value: true },
            { label: 'Solid', value: false },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setOutline(item.value)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                outline === item.value
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
