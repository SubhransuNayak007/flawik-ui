import React from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_COLLABORATORS = [
  {
    name: 'Miso',
    pill: 'bg-[var(--text-primary)]',
    pillText: 'text-[var(--text-inverse)]',
    cursor: 'text-[var(--text-primary)]',
  },
  {
    name: 'Soba',
    pill: 'bg-[var(--component-accent-fill)]',
    pillText: 'text-[var(--text-inverse)]',
    cursor: 'text-[var(--component-accent)]',
  },
];

const DEFAULT_PRESENCE_TONES = [
  'bg-[var(--text-primary)] text-[var(--text-inverse)]',
  'bg-[var(--component-accent-fill)] text-[var(--text-inverse)]',
  'bg-[var(--text-secondary)] text-[var(--text-inverse)]',
  'bg-[var(--sunken)] text-[var(--text-primary)]',
];

function PresenceStack({ tones, avatars, extraCount, className }) {
  const overlap = '-ml-2';
  const count = avatars?.length ? avatars.length : tones.length;

  return (
    <ul className={cn('m-0 flex list-none items-center p-0', className)} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => {
        const tone = tones[index % tones.length];
        const src = avatars?.[index];
        return (
          <li
            key={`${src ?? tone}-${index}`}
            className={cn('relative h-6 w-6 shrink-0', index > 0 && overlap)}
            style={{ zIndex: index + 1 }}
          >
            <span
              className={cn(
                'flex h-full w-full items-center justify-center overflow-hidden rounded-full text-[10px] font-semibold ring-2 ring-[var(--surface)]',
                tone,
              )}
            >
              {src ? (
                <img src={src} alt="" className="h-full w-full object-cover" draggable={false} />
              ) : (
                String.fromCharCode(77 + index)
              )}
            </span>
          </li>
        );
      })}
      {extraCount > 0 ? (
        <li className={cn('relative h-6 w-6 shrink-0', overlap)} style={{ zIndex: count + 1 }}>
          <span className="flex h-full w-full items-center justify-center rounded-full bg-[var(--sunken)] text-[10px] font-semibold tabular-nums text-[var(--text-secondary)] ring-2 ring-[var(--surface)]">
            +{extraCount}
          </span>
        </li>
      ) : null}
    </ul>
  );
}

function Cursor({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn('h-5 w-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]', className)}
    >
      <path
        d="M4 3.2 L4 19.4 L8.6 15.2 L11.4 21.2 L14 20 L11.2 14 L17.2 13.6 Z"
        fill="currentColor"
        stroke="white"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * AnimataCollabCard — multiplayer presence canvas card with animated cursors and avatar stack.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCollabCard({
  greeting = 'meow!',
  eyebrow = 'Now in reading room',
  intro = 'editing',
  conjunction = 'and',
  trailing = '',
  liveLabel = 'Live · 4 reading',
  presenceTones = DEFAULT_PRESENCE_TONES,
  avatars,
  extraCount = 2,
  collaborators = DEFAULT_COLLABORATORS,
  backgroundUrl,
  className,
}) {
  const [first, second] = collaborators;

  return (
    <div
      className={cn(
        'group/collab relative isolate aspect-[3/2] w-full max-w-md overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-md',
        className,
      )}
      style={
        backgroundUrl
          ? {
              backgroundImage: `url(${backgroundUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      <style>{`
        .animata-collab-host { animation: animata-collab-host 9s ease-in-out infinite; }
        .animata-collab-first { animation: animata-collab-first 5.5s ease-in-out infinite; }
        .animata-collab-second { animation: animata-collab-second 5.5s ease-in-out infinite 0.8s; }
        .animata-collab-ping { animation: animata-collab-ping 2.4s cubic-bezier(0, 0, 0.2, 1) infinite; }
        @keyframes animata-collab-host {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(-12deg); }
          25% { transform: translate3d(140px, 6px, 0) rotate(-4deg); }
          50% { transform: translate3d(148px, 46px, 0) rotate(8deg); }
          75% { transform: translate3d(-4px, 50px, 0) rotate(-2deg); }
        }
        @keyframes animata-collab-first {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-6px, -4px, 0) rotate(-4deg); }
        }
        @keyframes animata-collab-second {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(6px, -4px, 0) rotate(4deg); }
        }
        @keyframes animata-collab-ping {
          0% { transform: scale(1); opacity: 0.7; }
          75%, 100% { transform: scale(2.2); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .animata-collab-host, .animata-collab-first, .animata-collab-second, .animata-collab-ping {
            animation: none;
            transform: none;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(var(--border-strong)_1px,transparent_1.2px)] [background-size:14px_14px]"
      />

      <header className="absolute inset-x-5 top-4 z-10 flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[var(--text-secondary)]">
          <span className="relative inline-flex h-2 w-2 shrink-0">
            <span className="animata-collab-ping absolute inset-0 rounded-full bg-[var(--component-accent)] opacity-70" />
            <span className="relative inline-block h-full w-full rounded-full bg-[var(--component-accent)]" />
          </span>
          <span className="truncate tabular-nums">{liveLabel}</span>
        </span>
        <PresenceStack tones={presenceTones} avatars={avatars} extraCount={extraCount} />
      </header>

      <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 px-6 pb-5 pt-12">
        <p className="text-center text-xs font-semibold text-[var(--component-accent)]">{eyebrow}</p>

        <div className="relative w-4/5 max-w-full">
          <div className="relative grid place-items-center rounded-lg border-2 border-dashed border-[var(--component-accent)]/70 px-6 py-4">
            {[
              '-left-1 -top-1',
              '-right-1 -top-1',
              '-left-1 -bottom-1',
              '-right-1 -bottom-1',
            ].map((pos) => (
              <span
                key={pos}
                aria-hidden="true"
                className={cn(
                  'absolute h-2 w-2 rounded-[2px] bg-[var(--surface)] ring-[1.5px] ring-[var(--component-accent)]',
                  pos,
                )}
              />
            ))}
            <h2 className="text-4xl font-semibold leading-none tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {greeting}
            </h2>
          </div>

          <span
            aria-hidden="true"
            className="animata-collab-host pointer-events-none absolute -left-3 -top-3 text-[var(--text-primary)]"
          >
            <Cursor />
          </span>
        </div>

        <p className="flex flex-wrap items-center justify-center gap-1.5 text-sm font-medium text-[var(--text-secondary)]">
          <span>{intro}</span>
          <span className="relative inline-flex items-center">
            <span
              className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
                first.pill,
                first.pillText,
              )}
            >
              {first.name}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'animata-collab-first pointer-events-none absolute -bottom-3 -right-2',
                first.cursor,
              )}
            >
              <Cursor className="-scale-x-100" />
            </span>
          </span>
          <span className="text-[var(--text-subtle)]">{conjunction}</span>
          <span className="relative inline-flex items-center">
            <span
              className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
                second.pill,
                second.pillText,
              )}
            >
              {second.name}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                'animata-collab-second pointer-events-none absolute -right-3 -top-3',
                second.cursor,
              )}
            >
              <Cursor />
            </span>
          </span>
          {trailing ? <span>{trailing}</span> : null}
        </p>
      </div>
    </div>
  );
}
