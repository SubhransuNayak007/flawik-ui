import React from 'react';
import RbActivityRibbon from './RbActivityRibbon';

export default function RbActivityRibbonShowcase() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbActivityRibbon label="Purrs logged" unit="purrs" />
    </div>
  );
}
