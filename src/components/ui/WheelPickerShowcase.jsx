import React from 'react';
import WheelPicker from './WheelPicker';

export default function WheelPickerShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <WheelPicker options={['15 min', '30 min', '60 min', '90 min', '2 hrs']} defaultIndex={2} />
    </div>
  );
}
