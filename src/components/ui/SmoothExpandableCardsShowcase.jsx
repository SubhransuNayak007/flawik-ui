import React from 'react';
import SmoothExpandableCards from './SmoothExpandableCards';

const CARDS = [
  {
    id: 1,
    title: 'Moonlight Nap',
    image: '/images/cats/moon-cat.jpg',
    content: 'Quiet evening routines keep every library cat rested before the morning catalog check.',
    author: { name: 'Miso', role: 'Shelf Inspector', image: '/images/cats/moon-cat.jpg' },
  },
  {
    id: 2,
    title: 'Ceramic Study',
    image: '/images/arch/vase.jpg',
    content: 'Balanced proportions and soft matte glaze inspire clean surface contrast across Flawik.',
    author: { name: 'Biscuit', role: 'Archive Curator', image: '/images/cats/moon-cat.jpg' },
  },
  {
    id: 3,
    title: 'Midnight Patrol',
    image: '/images/cats/moon-cat.jpg',
    content: 'Every interactive card opens smoothly without jarring layout shifts.',
    author: { name: 'Clover', role: 'Motion Lead', image: '/images/cats/moon-cat.jpg' },
  },
];

export function SmoothExpandableCardsShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <SmoothExpandableCards cards={CARDS} />
    </div>
  );
}

export default SmoothExpandableCardsShowcase;
