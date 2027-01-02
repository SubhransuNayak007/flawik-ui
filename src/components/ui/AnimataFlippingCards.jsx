import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function FlipCardFront({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'absolute inset-0 flex h-full w-full flex-col items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] [backface-visibility:hidden]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function FlipCardBack({ className, children, ...props }) {
  return (
    <div
      className={cn(
        'absolute inset-0 flex h-full w-full flex-col items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--component-accent-fill)] p-4 text-[var(--text-inverse)] [backface-visibility:hidden] [transform:rotateY(180deg)]',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function FlippingCardsItem({ className, children, ...props }) {
  return (
    <div className={cn('group/flip h-52 w-40 perspective-[1000px]', className)} {...props}>
      <div className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover/flip:[transform:rotateY(180deg)]">
        {children}
      </div>
    </div>
  );
}

const DEFAULT_CARDS = [
  { front: 'Miso', back: 'Shelf A1 · Midnight Tabby' },
  { front: 'Soba', back: 'Shelf B4 · Ceramic Notes' },
  { front: 'Nori', back: 'Shelf C2 · Quiet Hours' },
];

/**
 * AnimataFlippingCards — responsive grid of 3D hover-flipping cards.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFlippingCards({ className, children, items = DEFAULT_CARDS, ...props }) {
  return (
    <div className={cn('grid grid-cols-3 gap-4 max-sm:grid-cols-2', className)} {...props}>
      {children ??
        items.map((item) => (
          <FlippingCardsItem key={item.front}>
            <FlipCardFront>
              <span className="text-lg font-semibold">{item.front}</span>
            </FlipCardFront>
            <FlipCardBack>
              <span className="text-center text-sm font-medium">{item.back}</span>
            </FlipCardBack>
          </FlippingCardsItem>
        ))}
    </div>
  );
}

AnimataFlippingCards.Item = Object.assign(FlippingCardsItem, {
  Front: FlipCardFront,
  Back: FlipCardBack,
});
