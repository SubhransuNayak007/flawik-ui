import React from 'react';
import FeatureCarousel from './FeatureCarousel';

const STEPS = [
  { id: '1', label: 'Step 01', title: 'Claim the box', body: 'Inspect every delivery carton before recycling day.' },
  { id: '2', label: 'Step 02', title: 'Test corners', body: 'Confirm snug wall contact for ideal ambush posture.' },
  { id: '3', label: 'Step 03', title: 'Nap firmly', body: 'Close eyes and ignore all nearby phone calls.' },
];

export default function FeatureCarouselShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <FeatureCarousel steps={STEPS} className="max-w-[340px]" />
    </div>
  );
}
