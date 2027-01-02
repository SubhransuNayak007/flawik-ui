import React from 'react';
import AnimataHoverInteraction from './AnimataHoverInteraction';

export default function AnimataHoverInteractionShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-8 p-6">
      <AnimataHoverInteraction title="Cats" size="4" />
      <AnimataHoverInteraction title="Library" size="4" />
    </div>
  );
}
