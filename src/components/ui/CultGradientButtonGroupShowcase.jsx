import React, { useState } from 'react';
import CultGradientButtonGroup from './CultGradientButtonGroup';

export default function CultGradientButtonGroupShowcase() {
  const [selected, setSelected] = useState('cats');

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-6">
      <CultGradientButtonGroup defaultActive={selected} onChange={setSelected} />
      <p className="text-[12px] text-[var(--text-secondary)]">Active view: {selected}</p>
    </div>
  );
}
