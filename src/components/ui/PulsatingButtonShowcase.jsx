import React, { useState } from 'react';
import PulsatingButton from './PulsatingButton';

export default function PulsatingButtonShowcase() {
  const [clicks, setClicks] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <PulsatingButton onClick={() => setClicks((c) => c + 1)}>
        {clicks ? `Purred ${clicks}×` : 'Start purring'}
      </PulsatingButton>
    </div>
  );
}
