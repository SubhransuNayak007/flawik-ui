import React from 'react';
import AmountPad from './AmountPad';

export default function AmountPadShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AmountPad unit="treats" />
    </div>
  );
}
