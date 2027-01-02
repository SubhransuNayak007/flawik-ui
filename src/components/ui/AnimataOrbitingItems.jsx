import React from 'react';
import { BookOpen, Bookmark, Cat, Compass, Feather, Moon } from 'lucide-react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_ITEMS = [
  <Cat key="cat" className="h-5 w-5 text-[var(--component-accent)]" aria-hidden="true" />,
  <BookOpen key="book" className="h-5 w-5 text-[var(--text-primary)]" aria-hidden="true" />,
  <Bookmark key="bookmark" className="h-5 w-5 text-[var(--text-primary)]" aria-hidden="true" />,
  <Compass key="compass" className="h-5 w-5 text-[var(--text-primary)]" aria-hidden="true" />,
  <Feather key="feather" className="h-5 w-5 text-[var(--text-primary)]" aria-hidden="true" />,
  <Moon key="moon" className="h-5 w-5 text-[var(--component-accent)]" aria-hidden="true" />,
];

function calculateItemStyle({ index, radius, totalItems }) {
  const angle = (index / totalItems) * 360;
  const radians = (angle * Math.PI) / 180;
  const x = radius * Math.cos(radians);
  const y = radius * Math.sin(radians);
  return {
    left: `${50 + x}%`,
    top: `${50 + y}%`,
    transform: 'translate(-50%, -50%)',
  };
}

/**
 * AnimataOrbitingItems — circular rotating ring of counter-rotating icon badges.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataOrbitingItems({
  radius = 46,
  items = DEFAULT_ITEMS,
  pauseOnHover = true,
  backgroundClassName,
  containerClassName,
  className,
}) {
  return (
    <div
      className={cn(
        'group/orbit relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] py-20',
        containerClassName,
      )}
    >
      <style>{`
        .animata-orbit-cw { animation: animata-orbit-spin 18s linear infinite; }
        .animata-orbit-ccw { animation: animata-orbit-spin 18s linear infinite reverse; }
        @keyframes animata-orbit-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animata-orbit-cw, .animata-orbit-ccw { animation: none; }
        }
      `}</style>
      <div
        className={cn(
          'absolute inset-0 h-full w-full bg-[var(--sunken)]',
          backgroundClassName,
        )}
      />
      <div
        className={cn(
          'animata-orbit-cw relative flex h-56 w-56 items-center justify-center',
          pauseOnHover && 'group-hover/orbit:[animation-play-state:paused]',
          className,
        )}
      >
        <div className="absolute h-full w-full rounded-full border-2 border-[var(--border-strong)]" />
        {items.map((item, index) => (
          <div
            key={index}
            className="absolute flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-sm"
            style={calculateItemStyle({ index, radius, totalItems: items.length })}
          >
            <div
              className={cn(
                'animata-orbit-ccw',
                pauseOnHover && 'group-hover/orbit:[animation-play-state:paused]',
              )}
            >
              {item}
            </div>
          </div>
        ))}
        <div className="absolute h-1/2 w-1/2 rounded-full border-2 border-[var(--border)]" />
      </div>
    </div>
  );
}
