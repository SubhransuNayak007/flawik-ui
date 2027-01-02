import React from 'react';
import AnimataRollText from './AnimataRollText';

export default function AnimataRollTextShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataRollText text="Browse Library" stagger="character" />
    </div>
  );
}
