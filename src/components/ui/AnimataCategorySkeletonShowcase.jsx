import React from 'react';
import AnimataCategorySkeleton from './AnimataCategorySkeleton';

export default function AnimataCategorySkeletonShowcase() {
  return (
    <div className="grid w-full max-w-xl grid-cols-2 gap-4 p-4">
      <AnimataCategorySkeleton variant="navigation" />
      <AnimataCategorySkeleton variant="graphs" />
    </div>
  );
}
