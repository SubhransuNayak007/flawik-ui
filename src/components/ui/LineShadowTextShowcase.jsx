import React from 'react';
import LineShadowText from './LineShadowText';

export default function LineShadowTextShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <LineShadowText className="text-[52px] leading-none tracking-[-0.04em] sm:text-[64px]">
        Miso
      </LineShadowText>
    </div>
  );
}
