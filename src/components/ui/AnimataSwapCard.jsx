import React, { useState } from 'react';
import { BookOpen, Cat } from 'lucide-react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function FlipCard({ image, title, description }) {
  return (
    <div className="group/flip h-72 w-56 perspective-[1000px]">
      <div className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover/flip:[transform:rotateY(180deg)]">
        <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] [backface-visibility:hidden]">
          <img src={image} alt={title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <div className="absolute inset-x-4 bottom-4 text-base font-semibold leading-tight text-white">
            {title}
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[var(--text-primary)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <p className="text-sm text-[var(--text-secondary)]">{description}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * AnimataSwapCard — vertical card swapper with 3D hover-flip cards and story caption.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSwapCard({
  firstImage = '/images/cats/moon-cat.jpg',
  secondImage = '/images/arch/vase.jpg',
  firstTitle = 'Moonlit Tabby',
  secondTitle = 'Stoneware Vase',
  firstDescription = 'A quiet tabby watching the library courtyard from the upper shelf.',
  secondDescription = 'Hand-thrown ceramic vessel resting beside the archival folios.',
  story = 'Toggle between paired archive cards, or hover to inspect the catalog note.',
}) {
  const [isFirstBoxVisible, setIsFirstBoxVisible] = useState(true);

  return (
    <div className="w-[400px] max-w-full rounded-3xl border border-[var(--border)] bg-[var(--sunken)] p-6 text-[var(--text-primary)] shadow-md">
      <div className="flex w-full gap-4 overflow-hidden">
        <button
          onClick={() => setIsFirstBoxVisible((prev) => !prev)}
          type="button"
          aria-label="Swap archive card"
          className="m-auto flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--component-accent)] hover:text-[var(--component-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
        >
          {isFirstBoxVisible ? (
            <Cat className="h-5 w-5" aria-hidden="true" />
          ) : (
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
        <div className="relative h-72 flex-1 overflow-hidden">
          <div
            className={cn(
              'absolute flex h-full w-full items-center justify-center transition-transform duration-700 ease-in-out',
              isFirstBoxVisible ? 'translate-y-0' : '-translate-y-full',
            )}
          >
            <FlipCard image={firstImage} title={firstTitle} description={firstDescription} />
          </div>
          <div
            className={cn(
              'absolute flex h-full w-full items-center justify-center transition-transform duration-700 ease-in-out',
              isFirstBoxVisible ? 'translate-y-full' : 'translate-y-0',
            )}
          >
            <FlipCard image={secondImage} title={secondTitle} description={secondDescription} />
          </div>
        </div>
      </div>
      <p className="mt-5 text-sm text-[var(--text-secondary)]">{story}</p>
    </div>
  );
}
