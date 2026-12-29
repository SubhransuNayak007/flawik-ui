import React, { useState } from 'react';
import TimelineReveal from './TimelineReveal';

export default function TimelineRevealShowcase() {
  const [active, setActive] = useState(1);

  return (
    <div className="flex w-full flex-col items-center gap-3 px-4">
      <TimelineReveal activeIndex={active} onSelect={setActive} />
      <p className="text-[12px] text-[var(--text-subtle)]">
        Click any milestone to animate the rail
      </p>
    </div>
  );
}
