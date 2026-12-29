import React, { useRef, useState } from 'react';
import GlassButton from './GlassButton';
import GlassToast from './GlassToast';

const SAMPLES = [
  { title: 'Treat bowl refilled', body: 'Salmon bites ready on the kitchen mat.' },
  { title: 'Sunbeam moved', body: 'East windowsill cleared until 14:20.' },
  { title: 'Library note saved', body: 'Added Miso’s nap schedule.' },
];

export default function GlassToastShowcase() {
  const counterRef = useRef(1);
  const [toasts, setToasts] = useState([{ id: 0, ...SAMPLES[0] }]);

  const push = () => {
    const id = counterRef.current++;
    const sample = SAMPLES[id % SAMPLES.length];
    setToasts((prev) => [{ id, ...sample }, ...prev].slice(0, 3));
  };

  const dismiss = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-4">
      <GlassButton variant="glass" size="sm" onClick={push}>
        Trigger toast
      </GlassButton>
      <GlassToast toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
