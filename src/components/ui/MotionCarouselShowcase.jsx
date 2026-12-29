import React from 'react';
import MotionCarousel from './MotionCarousel';

const SLIDES = [
  { id: '1', kicker: 'Slide 01', title: 'Morning sunbeam', body: 'East-facing sill hits peak warmth between 8:15 and 9:40 AM.' },
  { id: '2', kicker: 'Slide 02', title: 'Window patrol', body: 'Monitor passing sparrows from the stacked wool blankets.' },
  { id: '3', kicker: 'Slide 03', title: 'Evening sprint', body: 'Three hallway laps immediately following the dinner bell.' },
];

export default function MotionCarouselShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <MotionCarousel slides={SLIDES} />
    </div>
  );
}
