import React, { useRef, useState } from 'react';
import FancyMediaBetweenText from './FancyMediaBetweenText';

export default function FancyMediaBetweenTextShowcase() {
  const mediaRef = useRef(null);
  const [expanded, setExpanded] = useState(false);

  const toggle = () => {
    if (expanded) {
      mediaRef.current?.reset();
      setExpanded(false);
    } else {
      mediaRef.current?.animate();
      setExpanded(true);
    }
  };

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[160px] w-full flex-col items-center justify-center gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyMediaBetweenText
          firstText="Quiet"
          secondText="Library"
          mediaUrl="/images/cats/moon-cat.jpg"
          mediaType="image"
          triggerType="hover"
          mediaContainerClassName="h-12 w-16 rounded-xl border border-[var(--border)]"
          className="cursor-pointer text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
        />

        <FancyMediaBetweenText
          ref={mediaRef}
          firstText="Moon"
          secondText="Edition"
          mediaUrl="/images/arch/vase.jpg"
          mediaType="image"
          triggerType="ref"
          mediaContainerClassName="h-10 w-14 rounded-lg border border-[var(--component-accent,#007aff)]"
          className="text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-secondary)]"
        />
      </div>

      <button
        type="button"
        onClick={toggle}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        {expanded ? 'Collapse second row' : 'Expand second row'}
      </button>
    </div>
  );
}
