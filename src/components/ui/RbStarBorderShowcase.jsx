import React, { useState } from 'react';
import RbStarBorder from './RbStarBorder';

export default function RbStarBorderShowcase() {
  const [clicks, setClicks] = useState(0);

  return (
    <div className="flex w-full max-w-[440px] flex-col items-center gap-4 px-4">
      <RbStarBorder onClick={() => setClicks((c) => c + 1)}>
        Open cat catalog ({clicks})
      </RbStarBorder>
    </div>
  );
}
