import React from 'react';
import AvatarCircles from './AvatarCircles';

const CATS = [
  { name: 'Miso', initials: 'MI' },
  { name: 'Nori', initials: 'NO' },
  { name: 'Mochi', initials: 'MO' },
  { name: 'Biscuit', initials: 'BI' },
  { name: 'Shadow', initials: 'SH' },
];

export default function AvatarCirclesShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
      <AvatarCircles items={CATS} extraCount={12} />
      <p className="text-[12.5px] text-[var(--text-subtle)]">Resident library cats</p>
    </div>
  );
}
