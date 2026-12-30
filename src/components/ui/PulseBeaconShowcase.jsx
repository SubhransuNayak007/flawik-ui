import React from 'react';
import PulseBeacon from './PulseBeacon';

export default function PulseBeaconShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <PulseBeacon label="Listening for purrs" />
    </div>
  );
}
