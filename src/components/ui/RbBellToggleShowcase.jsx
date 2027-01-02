import React, { useState } from 'react';
import RbBellToggle from './RbBellToggle';

export default function RbBellToggleShowcase() {
  const [count, setCount] = useState(2);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 overflow-hidden p-6">
      <RbBellToggle
        offLabel="Notify for treats"
        onLabel="Treats alert on"
        count={count}
        clapper
        onChange={(next) => {
          if (next) setCount((c) => c + 1);
        }}
      />
    </div>
  );
}
