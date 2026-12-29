import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import BorderBeamButton from './BorderBeamButton';

export default function BorderBeamButtonShowcase() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4 px-4">
      <BorderBeamButton onClick={() => setCount((c) => c + 1)}>
        <Sparkles className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
        <span>{count > 0 ? `Clicked ${count} ${count === 1 ? 'time' : 'times'}` : 'Inspect component'}</span>
      </BorderBeamButton>
    </div>
  );
}
