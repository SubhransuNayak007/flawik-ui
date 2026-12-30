import React, { useId, useState } from 'react';
import { createDateInputController } from '@ui-sdk/react/date-input';
import { GlassButton } from '../glass-button';
import { GlassDateReel } from '../glass-date-reel';

const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const at = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(9, 0, 0, 0);
  return iso(d);
};
const nextMonday = () => (8 - new Date().getDay()) % 7 || 7;

export function GlassDateReelDemo() {
  const label = useId();
  const [send] = useState(createDateInputController);
  const [value, setValue] = useState(null);
  const when = value ? new Date(value) : null;

  return (
    <div className="flex h-[26rem] w-full max-w-xl flex-col items-center justify-center gap-5 px-4">
      <span id={label} className="sr-only">
        Send at
      </span>
      <GlassDateReel aria-labelledby={label} controller={send} defaultValue={at(1)} minuteStep={5} onValueChange={setValue} />
      <div className="flex flex-wrap justify-center gap-2">
        <GlassButton
          size="sm"
          material="tinted"
          className="bg-orange-500 text-white"
          onClick={() => send.setValue(at(0).slice(0, 11) + pad(Math.min(23, new Date().getHours() + 1)) + ':00')}
        >
          In an hour
        </GlassButton>
        <GlassButton size="sm" surface="liquid" onClick={() => send.setValue(at(1))}>
          Tomorrow, 9:00
        </GlassButton>
        <GlassButton size="sm" material="tinted" className="bg-purple-600 text-white" onClick={() => send.setValue(at(nextMonday()))}>
          Monday, 9:00
        </GlassButton>
      </div>
      <p aria-live="polite" className="h-5 text-sm text-neutral-500 tabular-nums dark:text-neutral-400">
        {when
          ? when.toLocaleString(undefined, { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })
          : ''}
      </p>
    </div>
  );
}
