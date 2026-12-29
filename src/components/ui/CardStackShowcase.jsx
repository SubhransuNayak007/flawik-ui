import React from 'react';
import CardStack from './CardStack';

const CARDS = [
  { id: 1, tag: 'Card 01', title: 'Miso', body: 'East windowsill guardian.' },
  { id: 2, tag: 'Card 02', title: 'Nori', body: 'Receipt collector and sprinter.' },
  { id: 3, tag: 'Card 03', title: 'Mochi', body: 'Professional cardboard loaf.' },
];

export default function CardStackShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <CardStack initialCards={CARDS} />
    </div>
  );
}
