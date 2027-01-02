import React from 'react';
import AnimataSwapText from './AnimataSwapText';

export default function AnimataSwapTextShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataSwapText initialText="Miso" finalText="Sleeping" />
    </div>
  );
}
