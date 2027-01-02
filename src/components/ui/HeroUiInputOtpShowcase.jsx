import React, { useState } from 'react';
import HeroUiInputOtp from './HeroUiInputOtp';

export default function HeroUiInputOtpShowcase() {
  const [code, setCode] = useState('42');

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <span className="text-xs font-semibold text-[var(--text-primary)]">
          Library access code
        </span>
        <HeroUiInputOtp maxLength={6} value={code} onChange={setCode}>
          <HeroUiInputOtp.Group>
            <HeroUiInputOtp.Slot index={0} />
            <HeroUiInputOtp.Slot index={1} />
            <HeroUiInputOtp.Slot index={2} />
          </HeroUiInputOtp.Group>
          <HeroUiInputOtp.Separator />
          <HeroUiInputOtp.Group>
            <HeroUiInputOtp.Slot index={3} />
            <HeroUiInputOtp.Slot index={4} />
            <HeroUiInputOtp.Slot index={5} />
          </HeroUiInputOtp.Group>
        </HeroUiInputOtp>
        <span className="text-xs text-[var(--text-subtle)] tabular-nums">
          {code.length === 6 ? `Entered: ${code}` : 'Type 6 digits'}
        </span>
      </div>
    </div>
  );
}
