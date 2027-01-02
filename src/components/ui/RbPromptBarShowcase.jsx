'use client';
import { useRef, useState } from 'react';
import RbPromptBar from './RbPromptBar';

export default function RbPromptBarShowcase() {
  const [busy, setBusy] = useState(false);
  const timer = useRef(null);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <RbPromptBar
        busy={busy}
        onSend={() => {
          setBusy(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setBusy(false), 1800);
        }}
        onStop={() => {
          clearTimeout(timer.current);
          setBusy(false);
        }}
        onAttach={() => 'cat-nap-log.md'}
        onDictate={() => new Promise((r) => setTimeout(() => r('Show me the quietest library shelf'), 900))}
      />
    </div>
  );
}
