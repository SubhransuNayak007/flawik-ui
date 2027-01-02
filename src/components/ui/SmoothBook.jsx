import { useReducedMotion } from 'framer-motion';

const BOOK_DEPTH = '29cqw';
const BOOK_BORDER_RADIUS = '6px 4px 4px 6px';
const DEFAULT_WIDTH = 196;
const DEFAULT_COLOR = 'var(--component-accent-fill)';

const BG_SHADOW =
  'linear-gradient(90deg, #fff0 0%, #fff0 12%, #ffffff40 29.25%, #fff0 50.5%, #fff0 75.25%, #ffffff40 91%, #fff0 100%), linear-gradient(90deg, #00000008 0%, #0000001a 12%, #0000 30%, #00000005 50%, #0003 73.5%, #00000080 75.25%, #00000026 85.25%, #0000 100%)';

const cx = (...args) => args.filter(Boolean).join(' ');

const StripeContent = ({ title, illustration, logo, width }) => (
  <>
    <div
      className="relative flex w-full flex-1 flex-row items-stretch gap-2 overflow-hidden [transform:translateZ(0px)]"
      style={{ background: 'var(--book-color)' }}
    >
      {illustration ? (
        <div className="flex-1 object-cover">{illustration}</div>
      ) : (
        <div className="flex-1" />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'var(--bg-shadow)', mixBlendMode: 'overlay' }}
      />
    </div>

    <div className="flex flex-row items-stretch">
      <div
        aria-hidden="true"
        className="min-w-[8.2%] opacity-20"
        style={{ background: 'var(--bg-shadow)' }}
      />
      <div
        className="flex w-full flex-col justify-between [container-type:inline-size]"
        style={{
          gap: `${(24 / DEFAULT_WIDTH) * width}px`,
          padding: '6.1%',
        }}
      >
        <span
          className="text-balance leading-[1.25em] font-semibold tracking-[-0.02em]"
          style={{ color: 'var(--book-text-color)', fontSize: '10.5cqw' }}
        >
          {title}
        </span>
        {logo ? <div>{logo}</div> : null}
      </div>
    </div>
  </>
);

const SimpleContent = ({ title, logo, width }) => (
  <div className="flex h-full w-full flex-row items-stretch">
    <div
      aria-hidden="true"
      className="min-w-[8.2%]"
      style={{
        background: 'var(--bg-shadow)',
        mixBlendMode: 'overlay',
        opacity: 1,
      }}
    />
    <div
      className="flex w-full flex-col justify-between [container-type:inline-size]"
      style={{
        gap: `${(16 / DEFAULT_WIDTH) * width}px`,
        padding: '6.1%',
      }}
    >
      <span
        className="text-balance leading-[1.25em] font-semibold tracking-[-0.02em]"
        style={{ color: 'var(--book-text-color)', fontSize: '12cqw' }}
      >
        {title}
      </span>
      {logo ? <div>{logo}</div> : null}
    </div>
  </div>
);

/**
 * SmoothBook — 3D perspective book cover with spine binding, page edges, and hover tilt.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothBook({
  title = 'Moon Cat Field Guide',
  variant = 'stripe',
  color = DEFAULT_COLOR,
  textColor,
  width = DEFAULT_WIDTH,
  illustration,
  logo,
  className,
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const bookWidth = `${width}px`;

  return (
    <div
      className={cx('inline-block w-fit', className)}
      style={{
        perspective: '900px',
        '--book-width': bookWidth,
        '--book-color': color,
        '--book-text-color':
          textColor ||
          (variant === 'simple' ? '#ffffff' : 'var(--text-primary)'),
        '--book-depth': BOOK_DEPTH,
        '--book-border-radius': BOOK_BORDER_RADIUS,
        '--bg-shadow': BG_SHADOW,
      }}
    >
      <div
        className={cx(
          'relative w-fit [container-type:inline-size] [transform-style:preserve-3d]',
          !shouldReduceMotion &&
            'transition-transform duration-[250ms] ease-out hover:[transform:rotateY(-20deg)_scale(1.066)_translateX(-8px)]',
        )}
        style={{ aspectRatio: '49 / 60', minWidth: bookWidth }}
      >
        <div
          className="absolute z-10 flex flex-col overflow-hidden border border-[var(--border)] [transform:translateZ(0px)] shadow-md"
          style={{
            background: variant === 'simple' ? color : 'var(--surface)',
            borderRadius: BOOK_BORDER_RADIUS,
            height: '100%',
            width: bookWidth,
          }}
        >
          {variant === 'stripe' ? (
            <StripeContent
              illustration={illustration}
              logo={logo}
              title={title}
              width={width}
            />
          ) : (
            <SimpleContent logo={logo} title={title} width={width} />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 border border-black/10"
            style={{ borderRadius: 'inherit' }}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bg-[linear-gradient(90deg,rgb(234,234,234)_0%,rgba(0,0,0,0)_70%),linear-gradient(rgb(255,255,255),rgb(250,250,250))]"
          style={{
            height: 'calc(100% - 6px)',
            top: '3px',
            transform: `translateX(calc(${bookWidth} - ${BOOK_DEPTH} / 2 - 3px)) rotateY(90deg) translateX(calc(${BOOK_DEPTH} / 2))`,
            width: `calc(${BOOK_DEPTH} - 2px)`,
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0"
          style={{
            backgroundColor: variant === 'simple' ? color : 'var(--surface)',
            borderRadius: BOOK_BORDER_RADIUS,
            height: '100%',
            transform: `translateZ(calc(-1 * ${BOOK_DEPTH}))`,
            width: bookWidth,
          }}
        />
      </div>
    </div>
  );
}
