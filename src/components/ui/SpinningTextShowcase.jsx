import React from 'react';
import SpinningText from './SpinningText';

export default function SpinningTextShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SpinningText text="FLAWIK LIBRARY — QUIET CRAFT — " radius={68} duration={18} />
    </div>
  );
}
