import React, { useState } from 'react';
import SpecularMetalButton from './SpecularMetalButton';

export default function SpecularMetalButtonShowcase() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex flex-col items-center gap-3 px-4 py-8">
      <SpecularMetalButton onClick={() => setClicks((n) => n + 1)}>
        {clicks > 0 ? `Polished ${clicks}` : 'Specular Action'}
      </SpecularMetalButton>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Sweep across the pill to track the brushed metallic highlight.
      </p>
    </div>
  );
}
