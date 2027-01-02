import React from 'react';
import AnimataBattery from './AnimataBattery';

export default function AnimataBatteryShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataBattery level={72} />
    </div>
  );
}
