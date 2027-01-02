import React from 'react';
import AnimataMirrorText from './AnimataMirrorText';

export default function AnimataMirrorTextShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataMirrorText text="MOON CAT" direction="up" />
    </div>
  );
}
