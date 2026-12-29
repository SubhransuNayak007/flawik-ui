import React from 'react';
import MotionDisclosure from './MotionDisclosure';

export default function MotionDisclosureShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-[340px]">
        <MotionDisclosure label="Cat care checklist" defaultOpen>
          Refresh water bowl at dawn, brush coat after afternoon nap, and leave the study door ajar for window patrol.
        </MotionDisclosure>
      </div>
    </div>
  );
}
