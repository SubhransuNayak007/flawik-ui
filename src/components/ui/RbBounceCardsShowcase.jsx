import React from 'react';
import RbBounceCards from './RbBounceCards';

export default function RbBounceCardsShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-2 px-4">
      <RbBounceCards />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Hover or focus a card to fan out the deck.
      </p>
    </div>
  );
}
