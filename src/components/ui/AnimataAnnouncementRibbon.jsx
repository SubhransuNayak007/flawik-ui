import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const cn = (...c) => c.filter(Boolean).join(' ');

function DefaultMessage() {
  return (
    <span className="inline-flex items-center">
      <span className="whitespace-nowrap px-10 text-sm font-normal text-white">
        New cat specimens and library components
      </span>
      <span className="text-white/60" aria-hidden="true">/</span>
    </span>
  );
}

/**
 * AnimataAnnouncementRibbon — full-width scrolling announcement strip with a leading badge and trailing link.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataAnnouncementRibbon({
  message,
  badge = 'New',
  ctaText = 'Learn more',
  ctaHref = '#catalog',
  repeat = 5,
  pauseOnHover = true,
  className = '',
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const content = message ?? <DefaultMessage />;
  const items = Array.from({ length: Math.max(1, repeat) });

  return (
    <div
      className={cn(
        'relative flex h-11 w-full items-center overflow-hidden border-b border-black/15 bg-[var(--component-accent-fill)] text-white',
        className,
      )}
      {...props}
    >
      <style>{`
        @keyframes animata-ribbon-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
        .animata-ribbon-track {
          display: flex;
          flex-shrink: 0;
          align-items: center;
          animation: animata-ribbon-scroll 18s linear infinite;
        }
        .animata-ribbon-group:hover .animata-ribbon-pause {
          animation-play-state: paused;
        }
      `}</style>

      {badge && (
        <div className="relative z-30 flex shrink-0 items-center self-stretch border-r border-white/15 bg-[var(--component-accent-fill)] px-4">
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white">
            {badge}
          </span>
        </div>
      )}

      <div className={cn('flex flex-1 overflow-hidden', pauseOnHover && 'animata-ribbon-group')}>
        {reduceMotion ? (
          <div className="flex items-center overflow-hidden px-4">{content}</div>
        ) : (
          <div className="flex w-full overflow-hidden">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 || undefined}
                className={cn('animata-ribbon-track', pauseOnHover && 'animata-ribbon-pause')}
              >
                {items.map((_, idx) => (
                  <div key={idx} className="shrink-0">
                    {content}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {ctaText && ctaHref && (
        <a
          href={ctaHref}
          className="group/cta relative z-30 flex shrink-0 items-center gap-1 self-stretch border-l border-white/15 bg-[var(--component-accent-fill)] px-4 text-xs font-semibold text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
        >
          <span>{ctaText}</span>
          <ChevronRight
            className="h-3.5 w-3.5 transition-transform group-hover/cta:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );
}
