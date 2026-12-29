import React from 'react';
import ShootingStars from './ShootingStars';

export default function ShootingStarsShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="relative flex h-[280px] w-full max-w-[520px] items-center justify-center overflow-hidden rounded-[26px] border border-white/10">
        <ShootingStars />
        <p className="relative z-10 text-[24px] font-semibold tracking-[-0.025em] text-white">
          Quiet night watch
        </p>
      </div>
    </div>
  );
}
