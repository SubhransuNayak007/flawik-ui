import React from 'react';

function ContentCard({ title, category, image, logo }) {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between bg-[var(--text-primary)] p-5"
      style={
        image
          ? {
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

      <div className="relative z-10 flex items-center justify-between gap-3">
        {category && (
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            {category}
          </span>
        )}
        {logo && (
          <img
            src={logo}
            alt=""
            className="h-8 w-8 rounded-lg object-cover ring-1 ring-white/20"
          />
        )}
      </div>

      {title && (
        <div className="relative z-10 text-xl font-semibold leading-snug tracking-tight text-white">
          {title}
        </div>
      )}
    </div>
  );
}

function SimpleImageCard({ image }) {
  return (
    <div
      className="relative h-full w-full rounded-3xl"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    />
  );
}

function HoverRevealSlip({ show }) {
  return (
    <div className="group/study relative aspect-[3/4] w-68 perspective-[1000px]">
      <div className="absolute inset-0 rounded-3xl border border-[var(--border)] bg-[var(--sunken)] shadow-md" />

      <div className="relative z-20 h-full w-full origin-left transition-transform duration-500 ease-out [transform-style:preserve-3d] group-hover/study:[transform:rotateY(-28deg)]">
        <div className="absolute flex h-full w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-md [backface-visibility:hidden]">
          {show}
        </div>
      </div>

      <div className="absolute -right-4 bottom-6 z-10 flex h-44 w-12 -translate-x-10 items-start justify-end rounded-r-2xl bg-[var(--component-accent-fill)] pr-1.5 pt-3 text-[12px] font-semibold text-[var(--text-inverse)] shadow-md transition-transform duration-300 ease-in-out group-hover/study:translate-x-0 group-hover/study:rotate-[4deg]">
        <div className="flex items-center gap-1.5 whitespace-nowrap [writing-mode:vertical-rl]">
          Read the story
        </div>
      </div>
    </div>
  );
}

/**
 * AnimataCaseStudyCard — 3D book-cover tilt card revealing a vertical bookmark tab on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCaseStudyCard({
  title = 'Nocturnal habits of the library cat',
  category = 'Archive Note',
  link = '#case-study',
  image = '/images/cats/moon-cat.jpg',
  logo,
  type = 'content',
}) {
  return (
    <a
      href={link}
      onClick={(e) => {
        if (link === '#case-study') e.preventDefault();
      }}
      className="block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent)]"
    >
      <HoverRevealSlip
        show={
          type === 'content' ? (
            <ContentCard title={title} category={category} image={image} logo={logo} />
          ) : (
            <SimpleImageCard image={image} />
          )
        }
      />
    </a>
  );
}
