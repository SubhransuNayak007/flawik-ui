import React from 'react';
import MotionDialog from './MotionDialog';

export default function MotionDialogShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <MotionDialog
        triggerLabel="Open nap report"
        title="Afternoon nap report"
        description="Miso logged 112 uninterrupted minutes on the living-room cushion."
      />
    </div>
  );
}
