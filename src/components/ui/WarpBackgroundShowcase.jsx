import React from 'react';
import WarpBackground from './WarpBackground';

export default function WarpBackgroundShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <WarpBackground className="flex h-52 w-full max-w-[360px] flex-col items-center justify-center gap-1 text-center">
        <span className="text-[20px] font-semibold text-white">Warp Backdrop</span>
        <span className="text-[12px] text-neutral-300">CSS perspective tunnel grid</span>
      </WarpBackground>
    </div>
  );
}
