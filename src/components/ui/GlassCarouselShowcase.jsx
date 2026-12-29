import React from 'react';
import GlassCarousel from './GlassCarousel';

const SLIDES = [
  { tag: 'Shelf 01', title: 'Miso', subtitle: 'Tabby who guards the warm keyboard.' },
  { tag: 'Shelf 02', title: 'Nori', subtitle: 'Tuxedo cat obsessed with receipts.' },
  { tag: 'Shelf 03', title: 'Mochi', subtitle: 'Calico sleeping inside every box.' },
  { tag: 'Shelf 04', title: 'Biscuit', subtitle: 'Ginger loaf on the east window sill.' },
  { tag: 'Shelf 05', title: 'Shadow', subtitle: 'Quiet Bombay watching the rain.' },
];

export default function GlassCarouselShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassCarousel slides={SLIDES} />
    </div>
  );
}
