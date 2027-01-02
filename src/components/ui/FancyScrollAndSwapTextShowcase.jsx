import React, { useRef } from 'react';
import FancyScrollAndSwapText from './FancyScrollAndSwapText';

export default function FancyScrollAndSwapTextShowcase() {
  const scrollRef = useRef(null);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center px-4">
      <div
        ref={scrollRef}
        className="h-[220px] w-full overflow-y-auto rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6"
      >
        <div className="flex h-[130px] items-end justify-center pb-4 text-[12px] text-[var(--text-subtle)]">
          Scroll down inside this box
        </div>
        <div className="flex h-[120px] items-center justify-center">
          <FancyScrollAndSwapText
            containerRef={scrollRef}
            className="text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
          >
            Flawik Library
          </FancyScrollAndSwapText>
        </div>
        <div className="flex h-[130px] items-start justify-center pt-4 text-[12px] text-[var(--text-subtle)]">
          Scroll back up
        </div>
      </div>
    </div>
  );
}
