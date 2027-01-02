import React, { useRef, useState } from 'react';
import RbScrollReveal from './RbScrollReveal';

const EFFECTS = ['fade', 'rise', 'flip', 'scale'];

export default function RbScrollRevealShowcase() {
  const scrollRef = useRef(null);
  const [effect, setEffect] = useState('rise');

  const handleSelect = (next) => {
    setEffect(next);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <div
          ref={scrollRef}
          className="h-[240px] w-full overflow-y-auto rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-4"
        >
          <div className="flex h-[170px] items-center justify-center">
            <p className="text-[13px] text-[var(--text-secondary)]">Scroll down to reveal the passage</p>
          </div>
          <div className="py-4">
            <RbScrollReveal
              key={effect}
              scrollContainerRef={scrollRef}
              effect={effect}
              baseOpacity={0.12}
              baseRotation={2}
              blurStrength={4}
              containerClassName="!my-0"
              textClassName="!text-[clamp(1.25rem,3vw,1.75rem)] !leading-[1.45] text-[var(--text-primary)]"
              wordAnimationEnd="bottom center"
              rotationEnd="bottom center"
            >
              Every library shelf is warmer when a quiet cat curls beside the open pages.
            </RbScrollReveal>
          </div>
          <div className="h-[160px]" />
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {EFFECTS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleSelect(item)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                effect === item
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
