import React, { useState } from 'react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DOT_DURATION = 0.12;
const LINE_DURATION = 0.15;
const STAGGER = 0.08;
const LINE_OFFSET = 0.04;

function computeDelays(index, active, prev) {
  const a = active ?? -1;
  const p = prev ?? -1;

  if (a > p) {
    if (p < 0) {
      return { dotDelay: index * STAGGER, lineDelay: index * STAGGER + LINE_OFFSET };
    }
    return {
      dotDelay: index > p ? (index - p) * STAGGER : 0,
      lineDelay: index === p ? 0 : index > p ? (index - p) * STAGGER + LINE_OFFSET : 0,
    };
  }

  if (a < p) {
    return {
      dotDelay: index <= p && index > a ? (p - index) * STAGGER : 0,
      lineDelay:
        index >= Math.max(a, 0) && index < p ? (p - 1 - index) * STAGGER + LINE_OFFSET : 0,
    };
  }

  return { dotDelay: 0, lineDelay: 0 };
}

const DEFAULT_STYLES = {
  lineColor: 'var(--border-strong)',
  activeLineColor: 'var(--component-accent)',
  dotColor: 'var(--border-strong)',
  activeDotColor: 'var(--component-accent)',
  dotSize: '1.25rem',
  titleColor: 'var(--text-primary)',
  activeTitleColor: 'var(--component-accent)',
  descriptionColor: 'var(--text-secondary)',
  dateColor: 'var(--text-subtle)',
};

const DEFAULT_EVENTS = [
  {
    id: '1',
    title: 'Shelf A Indexed',
    description: 'Cataloged 42 archival feline folios.',
    date: '09:00 AM',
  },
  {
    id: '2',
    title: 'Miso Nap Check',
    description: 'Sunny windowsill spot reserved.',
    date: '12:30 PM',
  },
  {
    id: '3',
    title: 'Evening Reading',
    description: 'Quiet hours begin in Room B.',
    date: '06:00 PM',
  },
];

function TimelineItem({
  event,
  isDotActive,
  isLineActive,
  isLast,
  dotDelay,
  lineDelay,
  onEnter,
  onClick,
  styles,
  customRender,
}) {
  const dotStyle = {
    width: styles.dotSize,
    height: styles.dotSize,
    borderColor: isDotActive ? styles.activeDotColor : styles.dotColor,
    backgroundColor: isDotActive ? styles.activeDotColor : 'var(--surface)',
    transform: isDotActive ? 'scale(1.2)' : 'scale(1)',
    transitionProperty: 'background-color, border-color, transform',
    transitionDuration: `${DOT_DURATION}s`,
    transitionDelay: `${dotDelay}s`,
    transitionTimingFunction: 'ease',
  };

  const lineFillStyle = {
    backgroundColor: styles.activeLineColor,
    transform: isLineActive ? 'scaleY(1)' : 'scaleY(0)',
    transformOrigin: 'top',
    transitionProperty: 'transform',
    transitionDuration: `${LINE_DURATION}s`,
    transitionDelay: `${lineDelay}s`,
    transitionTimingFunction: 'ease-in-out',
  };

  const titleStyle = {
    color: isDotActive ? styles.activeTitleColor : styles.titleColor,
    transitionProperty: 'color',
    transitionDuration: `${DOT_DURATION}s`,
    transitionDelay: `${dotDelay}s`,
  };

  return (
    <div
      className="flex last:mb-0"
      onMouseEnter={onEnter}
      onFocus={onEnter}
      {...(onClick
        ? {
            onClick,
            role: 'button',
            tabIndex: 0,
            onKeyDown: (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            },
          }
        : {})}
    >
      <div className="relative mr-4 flex flex-col items-center">
        <div
          className={cn('absolute bottom-0 top-0 w-1', isLast ? 'hidden' : 'block')}
          style={{ backgroundColor: styles.lineColor }}
        >
          <div className="h-full w-full" style={lineFillStyle} />
        </div>
        <div className="relative z-10 rounded-full border-4" style={dotStyle} />
      </div>
      <div className={cn('grow', !isLast && 'mb-4')}>
        {customRender ? (
          customRender(event)
        ) : (
          <>
            <h4 className="text-sm font-semibold leading-6" style={titleStyle}>
              {event.title}
            </h4>
            <p className="text-sm" style={{ color: styles.descriptionColor }}>
              {event.description}
            </p>
            <span className="text-xs tabular-nums" style={{ color: styles.dateColor }}>
              {event.date}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

/**
 * AnimataAnimatedtimeline — cascading timeline whose dots and connectors illuminate on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataAnimatedtimeline({
  events = DEFAULT_EVENTS,
  title = 'Library Schedule',
  containerClassName,
  timelineStyles,
  customEventRender,
  onEventHover,
  onEventClick,
  initialActiveIndex,
}) {
  const [state, setState] = useState({
    active: initialActiveIndex ?? null,
    prev: null,
  });
  const styles = { ...DEFAULT_STYLES, ...(timelineStyles ?? {}) };

  const setActive = (index) => {
    setState((s) => (s.active === index ? s : { active: index, prev: s.active }));
    onEventHover?.(index !== null ? events[index] : null);
  };

  return (
    <div
      className={cn(
        'w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text-primary)] shadow-sm',
        containerClassName,
      )}
    >
      <h3 className="text-lg font-semibold leading-tight">{title}</h3>
      <div className="relative pt-4" onMouseLeave={() => setActive(null)}>
        {events.map((event, index) => {
          const isDotActive = state.active !== null && index <= state.active;
          const isLineActive = state.active !== null && index < state.active;
          const { dotDelay, lineDelay } = computeDelays(index, state.active, state.prev);
          return (
            <TimelineItem
              key={event.id}
              event={event}
              isDotActive={isDotActive}
              isLineActive={isLineActive}
              isLast={index === events.length - 1}
              dotDelay={dotDelay}
              lineDelay={lineDelay}
              onEnter={() => setActive(index)}
              onClick={onEventClick ? () => onEventClick(event) : undefined}
              styles={styles}
              customRender={customEventRender}
            />
          );
        })}
      </div>
    </div>
  );
}
