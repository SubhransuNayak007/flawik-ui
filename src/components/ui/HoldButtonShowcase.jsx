import React from 'react';
import HoldButton from './HoldButton';

export default function HoldButtonShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <HoldButton label="Hold to reset naps" doneLabel="Reset complete" />
    </div>
  );
}
