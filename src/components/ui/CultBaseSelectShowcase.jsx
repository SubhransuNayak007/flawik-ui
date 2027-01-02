import React, { useState } from 'react';
import CultBaseSelect from './CultBaseSelect';

export default function CultBaseSelectShowcase() {
  const [breed, setBreed] = useState('tabby');

  return (
    <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 p-6">
      <CultBaseSelect value={breed} onChange={setBreed} />
      <p className="text-[12px] text-[var(--text-secondary)]">Selected: {breed}</p>
    </div>
  );
}
