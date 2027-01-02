import React, { useState } from 'react';
import CultHaloInput from './CultHaloInput';

export default function CultHaloInputShowcase() {
  const [name, setName] = useState('Mochi');

  return (
    <div className="flex flex-col items-center justify-center gap-2 p-6">
      <CultHaloInput value={name} onChange={(e) => setName(e.target.value)} aria-label="Cat name" />
      <p className="text-[12px] text-[var(--text-secondary)]">Value: {name || 'Empty'}</p>
    </div>
  );
}
