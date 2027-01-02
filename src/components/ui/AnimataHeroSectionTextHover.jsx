import React from 'react';
import { BookOpen, Bookmark, Cat, Compass, Feather, Map, Moon, Sparkles, Star } from 'lucide-react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const FIRST_ICONS = [
  { Icon: Cat, position: '-left-12 -top-6 group-hover/hero:-rotate-12 group-hover/hero:-translate-y-4' },
  { Icon: BookOpen, position: '-left-16 top-2 group-hover/hero:-rotate-12 group-hover/hero:-translate-x-4' },
  { Icon: Compass, position: '-right-12 -top-6 group-hover/hero:rotate-12 group-hover/hero:-translate-y-4' },
  { Icon: Bookmark, position: '-right-14 top-2 group-hover/hero:rotate-12 group-hover/hero:translate-x-4' },
];

const SECOND_ICONS = [
  { Icon: Moon, position: '-left-14 -top-4 -rotate-12 group-hover/hero:-translate-y-4' },
  { Icon: Feather, position: '-left-16 top-2 group-hover/hero:-rotate-12' },
  { Icon: Star, position: '-right-12 -top-6 rotate-12' },
  { Icon: Sparkles, position: '-right-14 top-2 group-hover/hero:rotate-12' },
];

/**
 * AnimataHeroSectionTextHover — hero headline whose highlighted phrases burst icons on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataHeroSectionTextHover({ className }) {
  return (
    <div
      className={cn(
        'relative flex min-h-[220px] w-full flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10',
        className,
      )}
    >
      <div className="flex flex-col items-center justify-center gap-5">
        <div className="flex flex-col items-center justify-center gap-1.5 text-center text-lg font-semibold tracking-tight sm:text-xl md:text-2xl">
          <div className="mb-1">
            <Map className="h-9 w-9 text-[var(--component-accent)]" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-[var(--text-secondary)]">Embark on</span>
            <div className="group/hero relative flex items-center">
              <span className="cursor-pointer text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors group-hover/hero:text-[var(--component-accent)]">
                Quiet Chapters
              </span>
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/hero:opacity-100">
                {FIRST_ICONS.map(({ Icon, position }, index) => (
                  <Icon
                    key={index}
                    aria-hidden="true"
                    className={cn(
                      'absolute h-5 w-5 text-[var(--component-accent)] transition-transform duration-300 ease-out group-hover/hero:scale-110',
                      position,
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="text-[var(--text-secondary)]">and</span>
            <div className="group/hero relative flex items-center">
              <span className="cursor-pointer text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors group-hover/hero:text-[var(--component-accent)]">
                Purr Along
              </span>
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/hero:opacity-100">
                {SECOND_ICONS.map(({ Icon, position }, index) => (
                  <Icon
                    key={index}
                    aria-hidden="true"
                    className={cn(
                      'absolute h-5 w-5 text-[var(--text-primary)] transition-transform duration-300 ease-out group-hover/hero:scale-110',
                      position,
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="h-11 cursor-pointer rounded-full bg-[var(--component-accent-fill)] px-6 text-sm font-semibold text-[var(--text-inverse)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
        >
          Begin reading
        </button>
      </div>
    </div>
  );
}
