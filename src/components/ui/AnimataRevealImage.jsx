import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_ITEMS = [
  {
    text: 'Feline Lore',
    images: [
      { src: '/images/cats/moon-cat.jpg', alt: 'Moonlit cat' },
      { src: '/images/arch/vase.jpg', alt: 'Ceramic vase' },
    ],
  },
  {
    text: 'Shelf Design',
    images: [
      { src: '/images/arch/vase.jpg', alt: 'Stoneware vessel' },
      { src: '/images/cats/moon-cat.jpg', alt: 'Library cat' },
    ],
  },
  {
    text: 'Field Notes',
    images: [
      { src: '/images/cats/moon-cat.jpg', alt: 'Quiet reader' },
      { src: '/images/arch/vase.jpg', alt: 'Archive jar' },
    ],
  },
];

function RevealImageListItem({ text, images }) {
  const container = 'pointer-events-none absolute right-6 -top-1 z-20 h-16 w-14';
  const effect =
    'relative h-full w-full scale-0 overflow-hidden rounded-md border border-[var(--border)] opacity-0 shadow-none transition-[transform,opacity,box-shadow] duration-500 group-hover/reveal:scale-100 group-hover/reveal:opacity-100 group-hover/reveal:shadow-lg';

  return (
    <div className="group/reveal relative h-fit w-fit cursor-pointer overflow-visible py-5">
      <p className="text-4xl font-semibold tracking-tight text-[var(--text-primary)] transition-opacity duration-500 group-hover/reveal:opacity-40 sm:text-5xl">
        {text}
      </p>
      <div className={container}>
        <div className={effect}>
          <img alt={images[1].alt} src={images[1].src} className="h-full w-full object-cover" />
        </div>
      </div>
      <div
        className={cn(
          container,
          'translate-x-0 translate-y-0 rotate-0 transition-transform delay-100 duration-500 group-hover/reveal:translate-x-5 group-hover/reveal:translate-y-5 group-hover/reveal:rotate-12',
        )}
      >
        <div className={effect}>
          <img alt={images[0].alt} src={images[0].src} className="h-full w-full object-cover" />
        </div>
      </div>
    </div>
  );
}

/**
 * AnimataRevealImage — typographic list that fans out paired thumbnail previews on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataRevealImage({
  heading = 'Archive Collections',
  items = DEFAULT_ITEMS,
}) {
  return (
    <div className="flex flex-col gap-1 px-6 py-4">
      <h3 className="text-xs font-semibold text-[var(--text-subtle)]">{heading}</h3>
      {items.map((item, index) => (
        <RevealImageListItem key={`${item.text}-${index}`} text={item.text} images={item.images} />
      ))}
    </div>
  );
}
