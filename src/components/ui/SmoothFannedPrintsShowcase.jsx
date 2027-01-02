import React from 'react';
import SmoothFannedPrints from './SmoothFannedPrints';

const PRINTS = [
  { src: '/images/cats/moon-cat.jpg', alt: 'Moonlight cat study' },
  { src: '/images/arch/vase.jpg', alt: 'Ceramic vase silhouette' },
  { src: '/images/cats/moon-cat.jpg', alt: 'Evening feline portrait' },
  { src: '/images/arch/vase.jpg', alt: 'Gallery vessel detail' },
];

export function SmoothFannedPrintsShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFannedPrints images={PRINTS} />
    </div>
  );
}

export default SmoothFannedPrintsShowcase;
