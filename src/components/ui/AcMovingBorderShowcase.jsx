import React, { useState } from 'react';
import AcMovingBorder from './AcMovingBorder';

export default function AcMovingBorderShowcase() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex min-h-[200px] w-full flex-col items-center justify-center gap-3 p-6">
      <AcMovingBorder onClick={() => setCount((c) => c + 1)}>
        {count > 0 ? `Purred ${count}x` : 'Summon Biscuit'}
      </AcMovingBorder>
      <span className="text-[11px] text-[var(--text-subtle)]">
        Orbiting single-blue node along SVG pill perimeter
      </span>
    </div>
  );
}
