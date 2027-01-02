import React from 'react';
import CurvedMarqueeText from './CurvedMarqueeText';

export default function CurvedMarqueeTextShowcase() {
  return (
    <div className="flex w-full max-w-2xl flex-col items-center justify-center gap-2 px-4 py-4">
      <CurvedMarqueeText
        text="Flawik library built for fast hands and sleepy cats"
        curveHeight={86}
        speed={46}
      />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Grab and fling the line along its arc to change speed and direction.
      </p>
    </div>
  );
}
