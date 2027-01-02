import React from 'react';
import SmoothFlexReel from './SmoothFlexReel';

const IMAGES = [
  { src: '/images/cats/moon-cat.jpg', alt: 'Moonlight cat portrait' },
  { src: '/images/arch/vase.jpg', alt: 'Ceramic vase silhouette' },
  { src: '/images/cats/moon-cat.jpg', alt: 'Evening feline study' },
  { src: '/images/arch/vase.jpg', alt: 'Gallery vessel' },
];

export function SmoothFlexReelShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFlexReel images={IMAGES} />
    </div>
  );
}

export default SmoothFlexReelShowcase;
