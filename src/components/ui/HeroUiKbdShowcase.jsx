import React from 'react';
import HeroUiKbd from './HeroUiKbd';

export default function HeroUiKbdShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-start gap-3 text-sm text-[var(--text-secondary)]">
        <div className="flex items-center gap-3">
          <HeroUiKbd>
            <HeroUiKbd.Abbr keyValue="command" />
            <HeroUiKbd.Content>K</HeroUiKbd.Content>
          </HeroUiKbd>
          <span>Search the library</span>
        </div>
        <div className="flex items-center gap-3">
          <HeroUiKbd>
            <HeroUiKbd.Abbr keyValue="command" />
            <HeroUiKbd.Abbr keyValue="shift" />
            <HeroUiKbd.Content>D</HeroUiKbd.Content>
          </HeroUiKbd>
          <span>Toggle dark mode</span>
        </div>
        <div className="flex items-center gap-3">
          <HeroUiKbd variant="light">
            <HeroUiKbd.Abbr keyValue="escape" />
          </HeroUiKbd>
          <span>Close open drawer</span>
        </div>
      </div>
    </div>
  );
}
