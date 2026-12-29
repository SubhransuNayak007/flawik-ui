import React, { useState } from 'react';
import GlassTextarea from './GlassTextarea';

export default function GlassTextareaShowcase() {
  const [text, setText] = useState('Miso slept through three deliveries and woke up exactly for dinner.');
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassTextarea label="Daily cat log" value={text} onChange={setText} />
    </div>
  );
}
