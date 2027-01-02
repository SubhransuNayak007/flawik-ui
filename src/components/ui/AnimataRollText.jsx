import React, {
  Fragment,
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

const ROLL_CSS = `
.roll-text {
  --roll-duration: 450ms;
  --roll-duration-reduced: 150ms;
  --roll-ease: cubic-bezier(0.77, 0, 0.175, 1);
  --roll-line-height: 1.1;
  font-kerning: none;
  line-height: var(--roll-line-height);
}
.roll-text:focus-visible {
  outline: 2px solid var(--component-accent);
  outline-offset: 3px;
  border-radius: 4px;
}
.roll-text__track {
  display: inline;
  line-height: inherit;
  white-space: pre;
}
.roll-unit {
  position: relative;
  display: inline-grid;
  overflow: clip;
  clip-path: inset(0);
  contain: paint;
  vertical-align: baseline;
  font-kerning: none;
  line-height: inherit;
}
.roll-unit__sizer,
.roll-unit__stack {
  grid-area: 1 / 1;
  line-height: inherit;
}
.roll-unit__sizer {
  visibility: hidden;
  pointer-events: none;
  user-select: none;
  white-space: pre;
}
.roll-unit__stack {
  position: absolute;
  inset-inline: 0;
  top: 0;
  display: flex;
  flex-direction: column;
  white-space: pre;
  transform: translateY(0);
}
.roll-unit__line {
  display: block;
  line-height: inherit;
  white-space: inherit;
}
@keyframes roll-stack-open {
  from { transform: translateY(0); }
  to { transform: translateY(-50%); }
}
.roll-text--animating .roll-unit__stack {
  animation: roll-stack-open var(--roll-unit-duration, var(--roll-duration)) var(--roll-ease)
    var(--roll-delay, 0ms) forwards;
}
.roll-text--open:not(.roll-text--animating) .roll-unit__stack {
  transform: translateY(-50%);
}
@media (prefers-reduced-motion: reduce) {
  .roll-text--animating .roll-unit__stack {
    animation-duration: var(--roll-duration-reduced);
  }
}
`;

function splitSegments(text, stagger, staggerMs, durationMs) {
  if (stagger === 'none') {
    return [{ key: 'whole', value: text, delay: 0, duration: durationMs }];
  }
  if (stagger === 'word') {
    const words = text.trim().split(/\s+/);
    return words.map((word, index) => ({
      key: `${index}-${word}`,
      value: word,
      delay: words.length <= 1 ? 0 : index * staggerMs,
      duration: durationMs,
    }));
  }
  return [...text].map((char, index) => ({
    key: `${index}-${char}`,
    value: char,
    delay: text.length <= 1 ? 0 : index * staggerMs,
    duration: durationMs,
  }));
}

const RollUnit = memo(function RollUnit({ segment, onStackAnimationEnd }) {
  return (
    <span
      className="roll-unit"
      style={{
        '--roll-delay': `${segment.delay}ms`,
        '--roll-unit-duration': `${segment.duration}ms`,
      }}
    >
      <span className="roll-unit__sizer" aria-hidden="true">
        {segment.value}
      </span>
      <span className="roll-unit__stack" aria-hidden="true" onAnimationEnd={onStackAnimationEnd}>
        <span className="roll-unit__line">{segment.value}</span>
        <span className="roll-unit__line">{segment.value}</span>
      </span>
    </span>
  );
});

/**
 * AnimataRollText — slot-machine vertical roll label supporting whole-label, word, and character stagger.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataRollText({
  text = 'Browse Library',
  groupHover = false,
  disabled = false,
  stagger = 'character',
  staggerMs = 24,
  durationMs = 260,
  className = '',
  tabIndex,
  style,
  onMouseEnter,
  onFocus,
  onAnimationEnd,
  ...props
}) {
  const segments = useMemo(
    () => splitSegments(text, stagger, staggerMs, durationMs),
    [text, stagger, staggerMs, durationMs],
  );

  const rootRef = useRef(null);
  const phaseRef = useRef('closed');
  const remainingRef = useRef(0);
  const reducedMotionRef = useRef(false);
  const [phase, setPhase] = useState('closed');

  const resolvedTabIndex = tabIndex ?? (groupHover ? undefined : 0);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    if (disabled && phase !== 'closed') {
      setPhase('closed');
    }
  }, [disabled, phase]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = media.matches;
    const onChange = (event) => {
      reducedMotionRef.current = event.matches;
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const playOpen = useCallback(() => {
    if (disabled || phaseRef.current === 'animating') return;

    if (reducedMotionRef.current) {
      setPhase('open');
      return;
    }

    remainingRef.current = segments.length;

    if (phaseRef.current === 'open') {
      setPhase('closed');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setPhase('animating'));
      });
      return;
    }

    setPhase('animating');
  }, [disabled, segments.length]);

  useLayoutEffect(() => {
    if (!groupHover || disabled) return undefined;
    const group = rootRef.current?.closest('[data-roll-group], .group\\/roll') ?? null;
    if (!group) return undefined;

    const playOnPointerFocus = (event) => {
      if (event.target?.matches?.(':focus-visible')) return;
      playOpen();
    };
    group.addEventListener('mouseenter', playOpen);
    group.addEventListener('focusin', playOnPointerFocus);

    return () => {
      group.removeEventListener('mouseenter', playOpen);
      group.removeEventListener('focusin', playOnPointerFocus);
    };
  }, [groupHover, disabled, playOpen]);

  const handleMouseEnter = (event) => {
    onMouseEnter?.(event);
    if (!groupHover && !disabled) playOpen();
  };

  const handleFocus = (event) => {
    onFocus?.(event);
    if (!groupHover && !disabled) playOpen();
  };

  const handleStackAnimationEnd = useCallback(
    (event) => {
      onAnimationEnd?.(event);
      if (phaseRef.current !== 'animating') return;
      remainingRef.current -= 1;
      if (remainingRef.current <= 0) setPhase('open');
    },
    [onAnimationEnd],
  );

  return (
    <>
      <style>{ROLL_CSS}</style>
      <span
        ref={rootRef}
        tabIndex={resolvedTabIndex}
        className={cn(
          'roll-text relative inline-block cursor-pointer text-2xl font-semibold text-[var(--text-primary)]',
          phase === 'animating' && 'roll-text--animating',
          phase === 'open' && 'roll-text--open',
          className,
        )}
        style={{ ...style, '--roll-duration': `${durationMs}ms` }}
        onMouseEnter={handleMouseEnter}
        onFocus={handleFocus}
        {...props}
      >
        <span className="sr-only">{text}</span>
        <span className="roll-text__track select-none" aria-hidden="true">
          {segments.map((segment, index) => (
            <Fragment key={segment.key}>
              {stagger === 'word' && index > 0 ? ' ' : null}
              <RollUnit segment={segment} onStackAnimationEnd={handleStackAnimationEnd} />
            </Fragment>
          ))}
        </span>
      </span>
    </>
  );
}
