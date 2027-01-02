import React from 'react';
import AcInfiniteMoving from './AcInfiniteMoving';

const QUOTES = [
  {
    quote: 'Zero visual clutter on the sunlit windowsill. Approved for afternoon naps.',
    name: 'Mochi',
    title: 'Senior Nap Architect',
  },
  {
    quote: 'Every border token aligns cleanly at 1px. Even on a cramped cardboard box.',
    name: 'Biscuit',
    title: 'Box Geometry Lead',
  },
  {
    quote: 'SF Pro Regular reads effortlessly between treats and laser pointer sprints.',
    name: 'Oliver',
    title: 'Typography Reviewer',
  },
  {
    quote: 'Only one blue accent, right where the focus ring belongs.',
    name: 'Luna',
    title: 'Accessibility Cat',
  },
];

export default function AcInfiniteMovingShowcase() {
  return (
    <div className="flex w-full flex-col gap-3 p-4">
      <AcInfiniteMoving items={QUOTES} direction="left" speedSeconds={24} />
      <AcInfiniteMoving items={QUOTES} direction="right" speedSeconds={28} />
    </div>
  );
}
