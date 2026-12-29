import React, { useState } from 'react';
import VoiceBloom from './VoiceBloom';
import GlassButton from './GlassButton';

export default function VoiceBloomShowcase() {
  const [active, setActive] = useState(true);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-4">
      <VoiceBloom active={active} />
      <GlassButton variant="glass" size="sm" onClick={() => setActive((a) => !a)}>
        {active ? 'Mute' : 'Listen'}
      </GlassButton>
    </div>
  );
}
