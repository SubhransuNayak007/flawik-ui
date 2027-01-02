import React from 'react';
import HeroUiHeader from './HeroUiHeader';

export default function HeroUiHeaderShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-64 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2">
        <HeroUiHeader>Library sections</HeroUiHeader>
        <ul className="mt-1 flex flex-col gap-0.5 text-sm text-[var(--text-primary)]">
          <li className="rounded-lg px-2 py-1.5 hover:bg-[var(--sunken)]">Inputs & forms</li>
          <li className="rounded-lg px-2 py-1.5 hover:bg-[var(--sunken)]">Cat cards</li>
          <li className="rounded-lg px-2 py-1.5 hover:bg-[var(--sunken)]">Navigation</li>
        </ul>
      </div>
    </div>
  );
}
