import React, {
  createContext,
  use,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const EXPAND_END = 0.55;
const CAPTION_START = 0.6;
const CAPTION_END = 0.92;
const ACTION_READY = 0.85;
const WHITESPACE = /\s+/;

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

function mergeRefs(...refs) {
  return (node) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    }
  };
}

const ApertureContext = createContext(null);

function useAperture(part) {
  const context = use(ApertureContext);
  if (!context) {
    throw new Error(`AnimataApertureReveal.${part} must be used within <AnimataApertureReveal>.`);
  }
  return context;
}

const APERTURE_CSS = `
.aperture__stage {
  --e: 0;
  --q: 0;
  --aperture-top: 50%;
  --aperture-right: 50%;
  --aperture-bottom: 50%;
  --aperture-left: 50%;
  --aperture-radius: 0px;
}
.aperture__media {
  clip-path: inset(
    calc(var(--aperture-top) * (1 - var(--e)))
    calc(var(--aperture-right) * (1 - var(--e)))
    calc(var(--aperture-bottom) * (1 - var(--e)))
    calc(var(--aperture-left) * (1 - var(--e)))
    round calc(var(--aperture-radius) * (1 - var(--e)))
  );
  will-change: clip-path;
}
.aperture__media > :not(.aperture__wash) {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(calc(1.32 - 0.32 * var(--e)));
  will-change: transform;
}
.aperture__wash { opacity: var(--q); }
.aperture__lead, .aperture__trail {
  opacity: calc(1 - var(--e) * 1.6);
  will-change: transform, opacity;
}
.aperture__lead { transform: translateX(calc(var(--e) * -42cqw)); }
.aperture__trail { transform: translateX(calc(var(--e) * 42cqw)); }
@container stage (width < 640px) {
  .aperture__lead { transform: translateY(calc(var(--e) * -44cqh)); }
  .aperture__trail { transform: translateY(calc(var(--e) * 44cqh)); }
}
.aperture__caption { opacity: clamp(0, var(--q) * 12, 1); }
.aperture__word {
  --w: clamp(0, (var(--q) * (var(--n) + 4) - var(--i)) / 4, 1);
  opacity: calc(0.16 + 0.84 * var(--w));
}
.aperture__action {
  opacity: clamp(0, (var(--q) - 0.8) * 5, 1);
  transform: translateY(calc((1 - clamp(0, (var(--q) - 0.8) * 5, 1)) * 12px));
}
.aperture__action:focus-within {
  opacity: 1;
  transform: none;
}
.aperture__hint { opacity: calc(0.6 - var(--e) * 4); }
.aperture__hint::after {
  content: "";
  width: 1px;
  height: 28px;
  background: currentColor;
  animation: animata-aperture-hint 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}
@media (prefers-reduced-motion: reduce) {
  .aperture__hint::after { animation: none; }
}
@keyframes animata-aperture-hint {
  0% { transform: scaleY(0); transform-origin: top; }
  50% { transform: scaleY(1); transform-origin: top; }
  51% { transform-origin: bottom; }
  100% { transform: scaleY(0); transform-origin: bottom; }
}
.aperture[data-static] .aperture__media { clip-path: none; }
.aperture[data-static] .aperture__media > :not(.aperture__wash),
.aperture[data-static] :is(.aperture__lead, .aperture__trail, .aperture__action) { transform: none; }
.aperture[data-static] :is(.aperture__wash, .aperture__lead, .aperture__trail, .aperture__caption, .aperture__word, .aperture__action) { opacity: 1; }
`;

/**
 * AnimataApertureReveal — scroll-driven pill aperture that widens into a full-bleed photograph with word-by-word captioning.
 * Adapted from codse/animata (MIT).
 */
function ApertureRevealRoot({
  children,
  length = 3,
  viewportHeight,
  className = '',
  style,
  ref,
  ...props
}) {
  const isStatic = Boolean(useReducedMotion());
  const headlineId = useId();
  const rootRef = useRef(null);
  const setRootRef = useMemo(() => mergeRefs(rootRef, ref), [ref]);
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const openingRef = useRef(null);
  const contained = viewportHeight !== undefined && !isStatic;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    container: contained ? rootRef : undefined,
    offset: ['start start', 'end end'],
  });
  const expand = useTransform(scrollYProgress, (p) => easeInOutCubic(clamp01(p / EXPAND_END)));
  const read = useTransform(scrollYProgress, (p) =>
    clamp01((p - CAPTION_START) / (CAPTION_END - CAPTION_START)),
  );

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const opening = openingRef.current;
    if (isStatic || !stage || !opening) return;

    let active = true;
    const measure = () => {
      if (!active) return;
      const s = stage.getBoundingClientRect();
      const w = opening.getBoundingClientRect();
      const scale = stage.offsetWidth ? s.width / stage.offsetWidth : 1;
      const local = (value) => `${value / scale}px`;
      stage.style.setProperty('--aperture-top', local(w.top - s.top));
      stage.style.setProperty('--aperture-right', local(s.right - w.right));
      stage.style.setProperty('--aperture-bottom', local(s.bottom - w.bottom));
      stage.style.setProperty('--aperture-left', local(w.left - s.left));
      stage.style.setProperty('--aperture-radius', local(w.height / 2));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    for (const sibling of opening.parentElement?.children ?? []) observer.observe(sibling);
    document.fonts?.ready.then(measure);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [isStatic]);

  const context = useMemo(
    () => ({ isStatic, headlineId, read, trackRef, openingRef }),
    [isStatic, headlineId, read],
  );

  const rootStyle = {
    ...style,
    '--aperture-length': Math.max(1.5, length),
    ...(contained ? { '--aperture-viewport': `${viewportHeight}px` } : null),
  };

  return (
    <ApertureContext value={context}>
      <style>{APERTURE_CSS}</style>
      <section
        ref={setRootRef}
        aria-labelledby={headlineId}
        {...props}
        className={cn(
          'aperture group/aperture relative w-full bg-[var(--aperture-ground)] text-[var(--aperture-ink)]',
          '[--aperture-accent-ink:#ffffff] [--aperture-accent:var(--component-accent-fill)] [--aperture-ground:var(--bg)] [--aperture-ink:var(--text-primary)] [--aperture-opening:var(--sunken)] [--aperture-viewport:100svh]',
          'data-[contained]:h-[var(--aperture-viewport)] data-[contained]:overflow-y-auto data-[contained]:[scrollbar-width:none]',
          'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--component-accent)]',
          className,
        )}
        data-static={isStatic ? '' : undefined}
        data-contained={contained ? '' : undefined}
        tabIndex={contained ? 0 : props.tabIndex}
        style={rootStyle}
      >
        <div
          ref={trackRef}
          className="relative h-[calc(var(--aperture-length)*var(--aperture-viewport))] group-data-[static]/aperture:h-auto"
        >
          <motion.div
            ref={stageRef}
            className={cn(
              'aperture__stage sticky top-0 h-[var(--aperture-viewport)] overflow-hidden [container:stage/size]',
              'group-data-[static]/aperture:relative group-data-[static]/aperture:grid group-data-[static]/aperture:h-auto group-data-[static]/aperture:[container:stage/inline-size] group-data-[static]/aperture:[grid-template-areas:"headline"_"media"]',
            )}
            style={isStatic ? undefined : { '--e': expand, '--q': read }}
          >
            {children}
          </motion.div>
        </div>
      </section>
    </ApertureContext>
  );
}

function ApertureMedia({ className = '', children, ...props }) {
  useAperture('Media');
  return (
    <div
      className={cn(
        'aperture__media absolute inset-0 z-[1] overflow-hidden bg-[var(--aperture-opening)]',
        'group-data-[static]/aperture:relative group-data-[static]/aperture:aspect-[16/10] group-data-[static]/aperture:max-h-svh group-data-[static]/aperture:min-h-[320px] group-data-[static]/aperture:[grid-area:media]',
        className,
      )}
      {...props}
    >
      {children}
      <div
        className="aperture__wash absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 via-55% to-black/10"
        aria-hidden="true"
      />
    </div>
  );
}

function ApertureHeadline({ as: Heading = 'h2', className = '', ...props }) {
  const { headlineId } = useAperture('Headline');
  return (
    <Heading
      {...props}
      className={cn(
        'aperture__headline pointer-events-none absolute inset-0 z-[2] m-0 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-[0.22em] px-[clamp(16px,4cqw,56px)] text-[clamp(2rem,6cqw,5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-balance break-words',
        'group-data-[static]/aperture:static group-data-[static]/aperture:flex group-data-[static]/aperture:flex-wrap group-data-[static]/aperture:justify-center group-data-[static]/aperture:gap-x-[0.22em] group-data-[static]/aperture:py-12 group-data-[static]/aperture:text-center group-data-[static]/aperture:[grid-area:headline]',
        className,
      )}
      id={headlineId}
    />
  );
}

function ApertureLead({ className = '', children, ...props }) {
  useAperture('Lead');
  return (
    <span
      className={cn(
        'aperture__lead min-w-0 justify-self-end text-right group-data-[static]/aperture:text-center',
        className,
      )}
      {...props}
    >
      {children}{' '}
    </span>
  );
}

function ApertureTrail({ className = '', ...props }) {
  useAperture('Trail');
  return (
    <span
      className={cn(
        'aperture__trail min-w-0 justify-self-start text-left group-data-[static]/aperture:text-center',
        className,
      )}
      {...props}
    />
  );
}

function ApertureOpening({ className = '', children, ref, ...props }) {
  const { openingRef } = useAperture('Opening');
  const setRef = useMemo(() => mergeRefs(openingRef, ref), [openingRef, ref]);
  return (
    <span
      ref={setRef}
      aria-hidden="true"
      className={cn(
        'block h-[0.86em] w-[2.1em] overflow-hidden rounded-full',
        'group-data-[static]/aperture:hidden group-data-[static]/aperture:data-[filled]:relative group-data-[static]/aperture:data-[filled]:block group-data-[static]/aperture:data-[filled]:bg-[var(--aperture-opening)]',
        className,
      )}
      data-filled={children ? '' : undefined}
      {...props}
    >
      {children}
    </span>
  );
}

function ApertureCaption({ className = '', ...props }) {
  useAperture('Caption');
  return (
    <div
      className={cn(
        'aperture__caption absolute inset-x-0 bottom-0 z-[3] flex flex-wrap items-end justify-between gap-x-10 gap-y-5 p-[clamp(20px,5cqw,48px)] text-white',
        'group-data-[static]/aperture:relative group-data-[static]/aperture:self-end group-data-[static]/aperture:[grid-area:media]',
        className,
      )}
      {...props}
    />
  );
}

function ApertureText({ children, className = '', ...props }) {
  useAperture('Text');
  const words = String(children).split(WHITESPACE).filter(Boolean);
  return (
    <p
      className={cn(
        'aperture__text m-0 max-w-[30em] text-[clamp(1.1rem,2.4cqw,1.75rem)] font-medium leading-[1.2] tracking-[-0.02em] text-pretty',
        className,
      )}
      {...props}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" style={{ '--n': words.length }}>
        {words.map((word, index) => (
          <span key={index} className="aperture__word" style={{ '--i': index }}>
            {word}{' '}
          </span>
        ))}
      </span>
    </p>
  );
}

function ApertureAction({ className = '', onFocus, ref: forwardedRef, ...props }) {
  const { isStatic, read, trackRef } = useAperture('Action');
  const ref = useRef(null);
  const setRef = useMemo(() => mergeRefs(ref, forwardedRef), [forwardedRef]);

  useMotionValueEvent(read, 'change', (value) => {
    ref.current?.toggleAttribute('data-ready', value > ACTION_READY);
  });

  const handleFocus = (event) => {
    onFocus?.(event);
    if (!isStatic && read.get() < ACTION_READY) {
      trackRef.current?.scrollIntoView({ block: 'end' });
    }
  };

  return (
    <div
      {...props}
      ref={setRef}
      className={cn(
        'aperture__action pointer-events-none focus-within:pointer-events-auto data-[ready]:pointer-events-auto group-data-[static]/aperture:pointer-events-auto',
        '*:inline-flex *:min-h-11 *:cursor-pointer *:items-center *:whitespace-nowrap *:rounded-full *:border-0 *:bg-[var(--aperture-accent)] *:px-5 *:text-sm *:font-semibold *:text-white *:no-underline *:transition-opacity',
        '*:hover:opacity-90 *:focus-visible:outline-2 *:focus-visible:outline-white *:focus-visible:outline-offset-2',
        className,
      )}
      onFocus={handleFocus}
    />
  );
}

function ApertureHint({ className = '', ...props }) {
  useAperture('Hint');
  return (
    <span
      aria-hidden="true"
      className={cn(
        'aperture__hint pointer-events-none absolute bottom-4 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] group-data-[static]/aperture:hidden',
        className,
      )}
      {...props}
    />
  );
}

const AnimataApertureReveal = Object.assign(ApertureRevealRoot, {
  Media: ApertureMedia,
  Headline: ApertureHeadline,
  Lead: ApertureLead,
  Opening: ApertureOpening,
  Trail: ApertureTrail,
  Caption: ApertureCaption,
  Text: ApertureText,
  Action: ApertureAction,
  Hint: ApertureHint,
});

export default AnimataApertureReveal;
export {
  ApertureAction,
  ApertureCaption,
  ApertureHeadline,
  ApertureHint,
  ApertureLead,
  ApertureMedia,
  ApertureOpening,
  ApertureRevealRoot,
  ApertureText,
  ApertureTrail,
};
