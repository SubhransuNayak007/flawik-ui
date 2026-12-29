import React from 'react';
import GlassAvatar from './GlassAvatar';

const CATS = [
  { initials: 'MI', name: 'Miso', status: 'Napping' },
  { initials: 'NO', name: 'Nori', status: 'Watching birds' },
  { initials: 'MO', name: 'Mochi', status: 'In a box' },
];

export default function GlassAvatarShowcase() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-4">
      <div className="flex items-center -space-x-3">
        {CATS.map((c) => (
          <GlassAvatar key={c.initials} initials={c.initials} name="" size={52} />
        ))}
        <span className="grid h-[52px] w-[52px] place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] text-[12.5px] font-semibold text-[var(--text-primary)]">
          +4
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-5 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-4">
        {CATS.map((c) => (
          <GlassAvatar key={c.name} {...c} />
        ))}
      </div>
    </div>
  );
}
