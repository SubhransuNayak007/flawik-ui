import React, { useId, useState } from 'react';
import {
  SmoothField,
  SmoothFieldControl,
  SmoothFieldDescription,
  SmoothFieldError,
  SmoothFieldLabel,
} from './SmoothField';

export function SmoothFieldShowcase() {
  const [name, setName] = useState('Miso');
  const id = useId();
  const invalid = name.trim().length < 2;

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <SmoothField>
          <SmoothFieldLabel htmlFor={id}>Cat Name</SmoothFieldLabel>
          <SmoothFieldControl
            id={id}
            value={name}
            invalid={invalid}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter a cat name…"
          />
          <SmoothFieldDescription>Shown on the Flawik shelf badge.</SmoothFieldDescription>
          <SmoothFieldError>{invalid ? 'Please enter at least 2 characters.' : null}</SmoothFieldError>
        </SmoothField>
      </div>
    </div>
  );
}

export default SmoothFieldShowcase;
