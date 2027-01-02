import React, { useState } from 'react';
import ChromePillCta from './ChromePillCta';

export default function ChromePillCtaShowcase() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center gap-3 px-4 py-8">
      <ChromePillCta
        label={count > 0 ? `Opened ${count} times` : 'Browse cat shelf'}
        onClick={() => setCount((c) => c + 1)}
      />
    </div>
  );
}
