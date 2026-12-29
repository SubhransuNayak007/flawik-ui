import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function MagneticButtonShowcase() {
  const [pressed, setPressed] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const handleClick = () => {
    setPressed(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setPressed(false), 1200);
  };

  return (
    <div className="flex flex-col items-center gap-4 px-4">
      <MagneticButton onClick={handleClick}>
        <span>{pressed ? 'Snapped cleanly' : 'Pull me gently'}</span>
        {pressed ? <Check className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
      </MagneticButton>
      <p className="text-[12px] text-[var(--text-subtle)]">
        Move around the button to feel the spring tether
      </p>
    </div>
  );
}
