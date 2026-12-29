import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import ShimmerButton from './ShimmerButton';

export default function ShimmerButtonShowcase() {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 1400);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-4 px-4">
      <ShimmerButton tone="ink" onClick={handleClick}>
        {clicked ? <Check className="h-4 w-4" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
        <span>{clicked ? 'Ready to ship' : 'Explore Flawik'}</span>
      </ShimmerButton>
      <ShimmerButton tone="blue" onClick={handleClick}>
        <span>Get component</span>
      </ShimmerButton>
    </div>
  );
}
