import React from 'react';
import HeroUiInput from './HeroUiInput';

export default function HeroUiInputShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col gap-3">
        <HeroUiInput placeholder="Primary cat search…" variant="primary" />
        <HeroUiInput placeholder="Secondary shelf filter…" variant="secondary" />
        <HeroUiInput placeholder="Disabled input" disabled />
      </div>
    </div>
  );
}
