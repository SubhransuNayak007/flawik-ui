import React from 'react';
import AnimataMaskText from './AnimataMaskText';

export default function AnimataMaskTextShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      <AnimataMaskText revealText="Miso is awake!" originalText="Quiet reading room" />
    </div>
  );
}
