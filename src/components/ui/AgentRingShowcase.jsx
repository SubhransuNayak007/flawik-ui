import React, { useState } from 'react';
import AgentRing from './AgentRing';
import GlassButton from './GlassButton';

export default function AgentRingShowcase() {
  const [active, setActive] = useState(true);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 px-4">
      <AgentRing active={active} size={136} />
      <GlassButton variant="glass" size="sm" onClick={() => setActive((a) => !a)}>
        {active ? 'Pause ring' : 'Resume ring'}
      </GlassButton>
    </div>
  );
}
