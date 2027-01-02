import React, { useEffect, useId, useRef, useState } from 'react';
import { Aperture, ArrowRight, Plane } from 'lucide-react';

const CLUB = ['Passport', 'Pasaporte', 'Passaporto', 'Passeport'];
const RAYS = Array.from({ length: 18 }, (_, j) => j * 20);
const BARS = Array.from({ length: 48 }, (_, i) => ({
  width: [1, 3, 1, 2, 1, 4, 2, 1, 1][(i * 13 + Math.floor(i / 5)) % 9],
  x: i * 4.5,
}));

const STAMP_POSITIONS = [
  'left-[4%] top-[14%] w-[48%] -rotate-12 text-[var(--component-accent,#007aff)]',
  'top-[24%] right-[5%] w-[42%] rotate-12 text-[var(--text-primary)]',
  'left-[12%] top-[46%] w-[46%] rotate-6 text-[var(--text-secondary)]',
  'top-[54%] right-[4%] w-[46%] -rotate-12 text-[var(--text-subtle)]',
  'bottom-[10%] left-[20%] w-[42%] -rotate-16 text-[var(--component-accent,#007aff)]',
];

const cn = (...args) => args.filter(Boolean).join(' ');

function StampInk({ index, mark }) {
  const path = useId();
  return (
    <svg
      aria-hidden="true"
      className="block h-auto w-full opacity-85"
      fill="none"
      viewBox={index === 1 ? '0 0 160 148' : '0 0 160 99'}
    >
      {index === 0 || index === 3 ? (
        <>
          <defs>
            <path d="M25 51a55 22 0 0 1 110 0" id={path} />
          </defs>
          <ellipse cx="80" cy="50" rx="74" ry="38" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="80" cy="50" rx="69" ry="33" stroke="currentColor" strokeDasharray="1 2" />
          <text fill="currentColor" fontSize="10" letterSpacing="2">
            <textPath href={`#${path}`} startOffset="50%" textAnchor="middle">
              {index === 0 ? 'ENTRY CONTROL' : 'FIELD SERVICE'}
            </textPath>
          </text>
          <path d="M31 55h15m68 0h15M48 68h64" opacity=".5" stroke="currentColor" strokeDasharray="2 2" />
          <text fill="currentColor" fontSize="16" fontWeight="700" textAnchor="middle" x="80" y="61">
            {mark}
          </text>
        </>
      ) : index === 1 ? (
        <>
          <defs>
            <path d="M19 76a61 61 0 0 1 122 0" id={path} />
          </defs>
          <text fill="currentColor" fontSize="9" fontWeight="700" letterSpacing="1.8">
            <textPath href={`#${path}`} startOffset="50%" textAnchor="middle">
              PASSPORT CONTROL
            </textPath>
          </text>
          {RAYS.map((angle) => (
            <path
              d="M77 26h6l-1 27h-4z"
              fill="currentColor"
              key={angle}
              opacity={angle > 60 && angle < 260 ? 0.72 : 0.38}
              transform={`rotate(${angle} 80 75)`}
            />
          ))}
          <circle cx="80" cy="75" r="52" stroke="currentColor" strokeDasharray="1 3" />
          <text fill="currentColor" fontSize="10" fontWeight="700" textAnchor="middle" x="80" y="79">
            {mark}
          </text>
        </>
      ) : (
        <>
          <path d="M5 18h150v60H5z" stroke="currentColor" strokeWidth="2.4" />
          <path d="M9 33h142M9 64h142" stroke="currentColor" strokeDasharray="2 1" />
          <text fill="currentColor" fontSize="10" fontWeight="600" letterSpacing="1.3" textAnchor="middle" x="80" y="29">
            TRANSIT AUTHORITY
          </text>
          <text fill="currentColor" fontSize="27" letterSpacing="3" textAnchor="middle" x="80" y="58">
            {mark}
          </text>
        </>
      )}
    </svg>
  );
}

function TicketCard({ ticket }) {
  if (!ticket) return null;
  const rows = [
    ['Passenger', ticket.passenger],
    ['Gate', ticket.gate],
    ['Flight', ticket.flight],
    ['Seat', ticket.seat],
  ];
  return (
    <article
      aria-label="Boarding pass"
      className="pointer-events-auto absolute top-[28%] right-[8%] w-[68%] font-mono"
    >
      <div className="origin-top-right overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-md transition-transform duration-300 [transform:translateY(3%)_rotate(-5deg)] hover:[transform:translate(-3%,-1%)_rotate(-7deg)_scale(1.03)] motion-reduce:transition-none">
        <header className="flex items-center gap-2 bg-[var(--text-primary)] px-3 py-1.5 text-[10px] font-semibold text-[var(--bg)]">
          <Plane aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">{ticket.airline}</span>
        </header>
        <div className="flex items-center gap-1.5 px-3 pt-2.5 text-lg font-semibold leading-none tracking-tight">
          <span>{ticket.from}</span>
          <ArrowRight aria-hidden="true" className="size-3.5 shrink-0 opacity-65" />
          <span>{ticket.to}</span>
        </div>
        <dl className="grid grid-cols-2 gap-x-2 gap-y-1 px-3 py-2 text-[9px] leading-snug">
          {rows.map(([label, value]) => (
            <div className="min-w-0" key={label}>
              <dt className="text-[var(--text-subtle)]">{label}</dt>
              <dd className="truncate font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mx-2.5 border-t border-dashed border-[var(--border)]" />
        <svg aria-hidden="true" className="mx-auto my-2 h-4 w-[86%]" fill="currentColor" preserveAspectRatio="none" viewBox="0 0 216 27">
          {BARS.map(({ width, x }) => (
            <rect height="27" key={x} width={width} x={x} />
          ))}
        </svg>
      </div>
    </article>
  );
}

/**
 * SmoothFieldPassport — 3D opening passport booklet with interactive entry
 * stamps and tucked boarding pass.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFieldPassport({
  brand = 'Flawik',
  className = '',
  coverMark,
  coverTitle = CLUB,
  defaultOpen = false,
  issued = 'ISS 2026',
  onOpenChange,
  open,
  pageTitle = 'Entry stamps',
  stamps = [],
  ticket,
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [activeStamp, setActiveStamp] = useState(null);
  const openNow = open ?? internalOpen;
  const bookId = useId();
  const rootRef = useRef(null);

  useEffect(() => {
    if (activeStamp === null) return undefined;
    const onDown = (e) => {
      if (e.target instanceof Element && !e.target.closest('[data-passport-stamp]')) {
        setActiveStamp(null);
      }
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [activeStamp]);

  const setOpen = (next) => {
    setActiveStamp(null);
    setInternalOpen(next);
    onOpenChange?.(next);
  };

  return (
    <section
      ref={rootRef}
      aria-label="Field Passport"
      className={cn('relative grid w-full justify-items-center gap-5 py-6', className)}
    >
      <div className="relative grid w-full justify-items-center" id={bookId}>
        <div
          className={cn(
            'relative aspect-[360/522] w-[200px] origin-[48%_50%] transition-transform duration-500 ease-out motion-reduce:transition-none',
            openNow && 'translate-x-[42%] -rotate-1',
          )}
        >
          <div className="relative h-full w-full [perspective:1300px] [transform-style:preserve-3d]">
            <div className="absolute inset-0 rounded-r-lg bg-[var(--text-primary)] shadow-lg" />
            <div className="absolute inset-x-[2px] top-[2px] bottom-[4px] overflow-visible rounded-r-md border-y border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,currentColor_0.8px,transparent_1.6px)] [background-size:12px_14px] opacity-[0.06]"
              />
              <div className={cn('absolute inset-0', !openNow && 'pointer-events-none opacity-0')}>
                <p className="absolute inset-x-3 top-3 m-0 text-center font-mono text-[8px] uppercase tracking-wider text-[var(--text-subtle)]">
                  {pageTitle}
                </p>
                {stamps.slice(0, 5).map((stamp, i) => (
                  <div
                    key={stamp.label}
                    data-passport-stamp=""
                    className={cn('absolute', STAMP_POSITIONS[i % STAMP_POSITIONS.length])}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveStamp(activeStamp === i ? null : i)}
                      aria-label={`${stamp.label}: ${stamp.details}`}
                      className="w-full cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                    >
                      <StampInk index={i} mark={stamp.mark ?? stamp.label.slice(0, 5).toUpperCase()} />
                    </button>
                    {activeStamp === i ? (
                      <div className="absolute bottom-full left-1/2 z-30 mb-1 w-36 -translate-x-1/2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-center text-[10px] text-[var(--text-primary)] shadow-md">
                        <p className="font-semibold">{stamp.label}</p>
                        <p className="text-[var(--text-secondary)]">{stamp.details}</p>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            <div
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute inset-x-[2px] top-[2px] bottom-[4px] z-10 origin-left transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none',
                openNow ? '[transform:translateZ(1px)_rotateY(-90deg)]' : '[transform:translateZ(1px)_rotateY(0deg)]',
              )}
            >
              <div className="absolute inset-0 rounded-r-md bg-[var(--sunken)] [backface-visibility:hidden]" />
              <div className="absolute inset-0 rounded-l-md bg-[var(--sunken)] [backface-visibility:hidden] [transform:rotateY(180deg)]" />
            </div>

            <div
              className={cn(
                'pointer-events-none absolute inset-x-0 top-0 bottom-[5px] z-20 origin-left transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none',
                openNow ? '[transform:translateZ(2px)_rotateY(-160deg)]' : '[transform:translateZ(2px)_rotateY(0deg)]',
              )}
            >
              <div className="absolute inset-0 overflow-hidden rounded-r-lg bg-[var(--text-primary)] font-mono text-[var(--bg)] [backface-visibility:hidden]">
                <header className="absolute top-[7%] right-[9%] flex gap-3 text-[8px] uppercase leading-relaxed">
                  <span>{brand}</span>
                  <span>
                    {coverTitle.slice(0, 4).map((line) => (
                      <span className="block" key={line}>
                        {line}
                      </span>
                    ))}
                  </span>
                </header>
                <span className="absolute top-1/2 left-1/2 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center opacity-80">
                  {coverMark ?? <Aperture className="size-6" aria-hidden="true" />}
                </span>
                <span className="absolute right-[9%] bottom-[7%] text-[8px] opacity-70">{issued}</span>
              </div>
              <div className="absolute inset-0 overflow-visible rounded-l-lg bg-[var(--sunken)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <TicketCard ticket={ticket} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        aria-controls={bookId}
        aria-expanded={openNow}
        className="min-h-9 cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        onClick={() => setOpen(!openNow)}
        type="button"
      >
        {openNow ? 'Close passport' : 'Open passport'}
      </button>
    </section>
  );
}
