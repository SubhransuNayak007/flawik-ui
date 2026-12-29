import React, { useState } from 'react';
import GlassInput from './GlassInput';

export default function GlassInputShowcase() {
  const [name, setName] = useState('Miso');
  const [note, setNote] = useState('Loves cardboard boxes and sunny rugs.');

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="flex w-full max-w-[360px] flex-col gap-4 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        <GlassInput label="Cat name" value={name} onChange={setName} maxLength={24} />
        <GlassInput label="Bio note" value={note} onChange={setNote} maxLength={80} multiline />
      </div>
    </div>
  );
}
