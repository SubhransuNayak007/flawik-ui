import React from 'react';
import SmoothFolderReveal from './SmoothFolderReveal';

const ITEMS = [
  {
    id: '1',
    content: <img src="/images/cats/moon-cat.jpg" alt="Moonlight cat" className="size-full object-cover" />,
  },
  {
    id: '2',
    content: <img src="/images/arch/vase.jpg" alt="Ceramic vase" className="size-full object-cover" />,
  },
  {
    id: '3',
    content: (
      <div className="flex size-full flex-col justify-between p-2.5 text-[10px]">
        <span className="font-semibold text-[var(--text-primary)]">Flawik Notes</span>
        <span className="text-[var(--text-secondary)]">Cat shelf index</span>
      </div>
    ),
  },
];

export function SmoothFolderRevealShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4 pt-12">
      <SmoothFolderReveal color="blue" items={ITEMS} label="Cats" />
    </div>
  );
}

export default SmoothFolderRevealShowcase;
