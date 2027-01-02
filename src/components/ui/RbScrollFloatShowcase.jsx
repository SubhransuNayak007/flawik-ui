import React, { useRef, useState } from 'react';
import RbScrollFloat from './RbScrollFloat';

const EFFECTS = ['float', 'flip', 'scatter', 'blur', 'wave'];

export default function RbScrollFloatShowcase() {
  const scrollRef = useRef(null);
  const [effect, setEffect] = useState('float');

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
          <div className="flex h-[180px] items-center justify-center">
            <p className="text-[13px] text-[var(--text-secondary)]">Scroll down inside this card</p>
          </div>
          <div className="flex min-h-[180px] items-center justify-center py-6">
            <RbScrollFloat
              key={effect}
              scrollContainerRef={scrollRef}
              effect={effect}
              containerClassName="!my-0"
              textClassName="!text-[clamp(2rem,5vw,3.5rem)] text-[var(--text-primary)]"
              scrollStart="top bottom"
              scrollEnd="center center"
            >
              Cat Nap Club
            </RbScrollFloat>
          </div>
          <div className="h-[140px]" />
        </div>

        <div className="inline-flex flex-wrap justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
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
