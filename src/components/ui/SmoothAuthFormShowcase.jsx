import { useState } from 'react';
import SmoothAuthForm from './SmoothAuthForm';

export default function SmoothAuthFormShowcase() {
  const [mode, setMode] = useState('sign-in');
  const [status, setStatus] = useState('idle');

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <SmoothAuthForm
        mode={mode}
        onModeChange={setMode}
        onSubmit={() => {
          setStatus('submitting');
          window.setTimeout(() => setStatus('success'), 700);
        }}
        showMagicLink
        status={status}
      />
    </div>
  );
}
