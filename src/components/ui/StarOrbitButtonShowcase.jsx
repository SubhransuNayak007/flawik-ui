import React, { useState } from 'react';
import { Star } from 'lucide-react';
import StarOrbitButton from './StarOrbitButton';

export default function StarOrbitButtonShowcase() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3 px-4 py-8">
      <StarOrbitButton onClick={() => setSaved((s) => !s)}>
        <Star
          className="h-4 w-4 text-[var(--component-accent,#007aff)]"
          fill={saved ? 'currentColor' : 'none'}
          aria-hidden="true"
        />
        <span>{saved ? 'Starred in Flawik' : 'Star component'}</span>
      </StarOrbitButton>
    </div>
  );
}
