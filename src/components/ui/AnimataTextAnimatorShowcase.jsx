import React from 'react';
import AnimataTextAnimator from './AnimataTextAnimator';

export default function AnimataTextAnimatorShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataTextAnimator
        samples={['Miso naps by the window.', 'Yuzu guards the index.', 'Quiet reading hours.']}
      />
    </div>
  );
}
