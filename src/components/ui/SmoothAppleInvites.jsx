import { Crown } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';

const breakpoints = {
  '2xl': 1536,
  lg: 1024,
  md: 768,
  sm: 640,
  xl: 1280,
};

const DEFAULT_CARD_WIDTH = 240;
const DEFAULT_ASPECT_RATIO = 1.5625;
const BASE_BADGE_FONT_SIZE = 12;
const BASE_BADGE_PADDING_X = 12;
const BASE_BADGE_PADDING_Y = 3;
const BASE_BADGE_ICON_SIZE = 14;
const BASE_TITLE_FONT_SIZE = 18;
const BASE_SUBTITLE_FONT_SIZE = 12;
const BASE_LOCATION_FONT_SIZE = 12;
const BASE_AVATAR_SIZE = 24;
const BASE_CONTENT_PADDING = 24;
const BASE_BADGE_TOP = 16;
const BASE_BADGE_LEFT = 16;
const BASE_BADGE_GAP = 8;
const BASE_AVATAR_GAP = 8;
const BASE_AVATAR_MARGIN_BOTTOM = 8;
const BASE_TITLE_MARGIN_BOTTOM = 4;
const BASE_LINE_HEIGHT = 1.4;
const BADGE_PADDING_Y_SCALE_FACTOR = 0.7;

const MIN_BADGE_FONT_SIZE = 10;
const MIN_BADGE_PADDING_X = 8;
const MIN_BADGE_PADDING_Y = 1;
const MIN_BADGE_ICON_SIZE = 12;
const MIN_TITLE_FONT_SIZE = 14;
const MIN_SUBTITLE_FONT_SIZE = 10;
const MIN_LOCATION_FONT_SIZE = 10;
const MIN_AVATAR_SIZE = 20;
const MIN_CONTENT_PADDING = 12;
const MIN_BADGE_TOP = 8;
const MIN_BADGE_LEFT = 8;
const MIN_BADGE_GAP = 4;
const MIN_AVATAR_GAP = 4;
const MIN_AVATAR_MARGIN_BOTTOM = 4;
const MIN_TITLE_MARGIN_BOTTOM = 2;

const cx = (...args) => args.filter(Boolean).join(' ');

const wrap = (min, max, v) => {
  const range = max - min;
  if (range <= 0) return min;
  return ((((v - min) % range) + range) % range) + min;
};

function formatSize(size) {
  return typeof size === 'number' ? `${size}px` : size;
}

function getInitialSize(size, defaultValue) {
  if (!size) return formatSize(defaultValue);
  if (typeof size === 'number' || typeof size === 'string') {
    return formatSize(size);
  }
  if (size.base !== undefined) return formatSize(size.base);
  return formatSize(defaultValue);
}

function getSizeForBreakpoint(size, width) {
  if (width >= breakpoints['2xl']) {
    return size['2xl'] ?? size.xl ?? size.lg ?? size.md ?? size.sm ?? size.base;
  }
  if (width >= breakpoints.xl) {
    return size.xl ?? size.lg ?? size.md ?? size.sm ?? size.base;
  }
  if (width >= breakpoints.lg) {
    return size.lg ?? size.md ?? size.sm ?? size.base;
  }
  if (width >= breakpoints.md) {
    return size.md ?? size.sm ?? size.base;
  }
  if (width >= breakpoints.sm) {
    return size.sm ?? size.base;
  }
  return size.base;
}

function useResponsiveSize(size, defaultValue) {
  const [currentSize, setCurrentSize] = useState(() =>
    getInitialSize(size, defaultValue),
  );

  useEffect(() => {
    if (!size || typeof size === 'number' || typeof size === 'string') return;
    const updateSize = () => {
      const selectedSize = getSizeForBreakpoint(size, window.innerWidth);
      if (selectedSize !== undefined) {
        setCurrentSize(formatSize(selectedSize));
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [size]);

  return currentSize;
}

function parseSize(size) {
  const num = Number.parseFloat(size);
  return Number.isNaN(num) ? 0 : num;
}

function calculateHeightFromWidth(width, aspectRatio) {
  const widthNum = parseSize(width);
  if (widthNum === 0) return width;
  return `${widthNum * aspectRatio}px`;
}

/**
 * SmoothAppleInvites — fanned rotating invite card carousel with blurred bottom scrim.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAppleInvites({
  events = [],
  interval = 3000,
  className = '',
  cardClassName = '',
  activeIndex: controlledIndex,
  onChange,
  cardWidth = DEFAULT_CARD_WIDTH,
  cardHeight,
  aspectRatio = DEFAULT_ASPECT_RATIO,
}) {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const isInView = useInView(stageRef);
  const [internalPage, setInternalPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const responsiveWidth = useResponsiveSize(cardWidth, DEFAULT_CARD_WIDTH);

  const variants = useMemo(
    () => ({
      center: {
        opacity: 1,
        rotate: 0,
        scale: 1,
        transition: shouldReduceMotion
          ? { duration: 0 }
          : { damping: 30, duration: 0.25, stiffness: 300, type: 'spring' },
        x: '-50%',
        zIndex: 3,
      },
      hidden: {
        opacity: 0,
        transition: shouldReduceMotion ? { duration: 0 } : { duration: 0.3 },
        zIndex: 1,
      },
      left: {
        opacity: 0.8,
        rotate: -12,
        scale: 0.9,
        transition: shouldReduceMotion
          ? { duration: 0 }
          : { damping: 30, duration: 0.25, stiffness: 300, type: 'spring' },
        x: '-130%',
        zIndex: 2,
      },
      right: {
        opacity: 0.8,
        rotate: 12,
        scale: 0.9,
        transition: shouldReduceMotion
          ? { duration: 0 }
          : { damping: 30, duration: 0.25, stiffness: 300, type: 'spring' },
        x: '30%',
        zIndex: 2,
      },
    }),
    [shouldReduceMotion],
  );

  const explicitHeight = useResponsiveSize(
    cardHeight,
    calculateHeightFromWidth(responsiveWidth, aspectRatio),
  );
  const [calculatedHeight, setCalculatedHeight] = useState(() =>
    calculateHeightFromWidth(responsiveWidth, aspectRatio),
  );

  useEffect(() => {
    if (cardHeight === undefined) {
      setCalculatedHeight(
        calculateHeightFromWidth(responsiveWidth, aspectRatio),
      );
    }
  }, [responsiveWidth, aspectRatio, cardHeight]);

  const responsiveHeight =
    cardHeight === undefined ? calculatedHeight : explicitHeight;

  const cardWidthNum = parseSize(responsiveWidth);
  const scaleFactor = cardWidthNum / DEFAULT_CARD_WIDTH;

  const badgeFontSize = Math.max(
    MIN_BADGE_FONT_SIZE,
    Math.round(BASE_BADGE_FONT_SIZE * scaleFactor),
  );
  const badgePaddingX = Math.max(
    MIN_BADGE_PADDING_X,
    Math.round(BASE_BADGE_PADDING_X * scaleFactor),
  );
  const badgePaddingY = Math.max(
    MIN_BADGE_PADDING_Y,
    Math.round(BASE_BADGE_PADDING_Y * scaleFactor * BADGE_PADDING_Y_SCALE_FACTOR),
  );
  const badgeIconSize = Math.max(
    MIN_BADGE_ICON_SIZE,
    Math.round(BASE_BADGE_ICON_SIZE * scaleFactor),
  );
  const titleFontSize = Math.max(
    MIN_TITLE_FONT_SIZE,
    Math.round(BASE_TITLE_FONT_SIZE * scaleFactor),
  );
  const subtitleFontSize = Math.max(
    MIN_SUBTITLE_FONT_SIZE,
    Math.round(BASE_SUBTITLE_FONT_SIZE * scaleFactor),
  );
  const locationFontSize = Math.max(
    MIN_LOCATION_FONT_SIZE,
    Math.round(BASE_LOCATION_FONT_SIZE * scaleFactor),
  );
  const avatarSize = Math.max(
    MIN_AVATAR_SIZE,
    Math.round(BASE_AVATAR_SIZE * scaleFactor),
  );
  const contentPadding = Math.max(
    MIN_CONTENT_PADDING,
    Math.round(BASE_CONTENT_PADDING * scaleFactor),
  );
  const badgeTop = Math.max(MIN_BADGE_TOP, Math.round(BASE_BADGE_TOP * scaleFactor));
  const badgeLeft = Math.max(MIN_BADGE_LEFT, Math.round(BASE_BADGE_LEFT * scaleFactor));
  const badgeGap = Math.max(MIN_BADGE_GAP, Math.round(BASE_BADGE_GAP * scaleFactor));
  const avatarGap = Math.max(MIN_AVATAR_GAP, Math.round(BASE_AVATAR_GAP * scaleFactor));
  const avatarMarginBottom = Math.max(
    MIN_AVATAR_MARGIN_BOTTOM,
    Math.round(BASE_AVATAR_MARGIN_BOTTOM * scaleFactor),
  );
  const titleMarginBottom = Math.max(
    MIN_TITLE_MARGIN_BOTTOM,
    Math.round(BASE_TITLE_MARGIN_BOTTOM * scaleFactor),
  );

  const page = controlledIndex === undefined ? internalPage : controlledIndex;
  const setPage = (val, dir) => {
    setInternalPage(val);
    setDirection(dir);
    onChange?.(val);
  };

  const activeIndex = events.length ? wrap(0, events.length, page) : 0;
  const setPageRef = useRef(setPage);

  useEffect(() => {
    setPageRef.current = setPage;
  });

  useEffect(() => {
    if (shouldReduceMotion || !isInView || events.length < 2 || interval <= 0) {
      return;
    }
    const timer = setInterval(() => {
      if (!document.hidden) {
        setPageRef.current(page + 1, 1);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [events.length, interval, isInView, page, shouldReduceMotion]);

  const offsets = [0];
  if (events.length > 1) offsets.push(1);
  if (events.length > 2) offsets.unshift(-1);

  const visibleEvents = events.length
    ? offsets.map((offset) => ({
        event: events[wrap(0, events.length, activeIndex + offset)],
        offset,
      }))
    : [];

  const getVariant = (offset) => {
    if (offset === 0) return 'center';
    if (offset < 0) return 'left';
    return 'right';
  };

  const renderBackground = (event) => {
    if (event.backgroundClassName) {
      return <div className={cx('h-full w-full', event.backgroundClassName)} />;
    }
    if (event.image) {
      return (
        <img
          alt={event.title || ''}
          className="h-full w-full object-cover"
          draggable={false}
          height={400}
          src={event.image}
          width={400}
        />
      );
    }
    return <div className="h-full w-full bg-[var(--neutral-800)]" />;
  };

  return (
    <div
      className={cx(
        'relative flex h-full w-full items-center justify-center',
        className,
      )}
      ref={stageRef}
    >
      <AnimatePresence custom={direction} initial={false}>
        {visibleEvents.map(({ event, offset }) => (
          <motion.div
            animate={getVariant(offset)}
            className={cx(
              'absolute top-1/2 left-1/2 origin-center -translate-y-1/2',
              cardClassName,
            )}
            custom={direction}
            exit="hidden"
            initial="hidden"
            key={event.id}
            style={{ height: responsiveHeight, width: responsiveWidth }}
            variants={variants}
          >
            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--neutral-900)]">
              {renderBackground(event)}
              {event.badge ? (
                <div
                  className="absolute z-10"
                  style={{ left: `${badgeLeft}px`, top: `${badgeTop}px` }}
                >
                  <span
                    className="flex flex-row items-center rounded-full bg-black/50 font-semibold text-white backdrop-blur-xl"
                    style={{
                      fontSize: `${badgeFontSize}px`,
                      gap: `${badgeGap}px`,
                      paddingBottom: `${badgePaddingY}px`,
                      paddingLeft: `${badgePaddingX}px`,
                      paddingRight: `${badgePaddingX}px`,
                      paddingTop: `${badgePaddingY}px`,
                    }}
                  >
                    <Crown size={badgeIconSize} />
                    {event.badge}
                  </span>
                </div>
              ) : null}
              <div
                className="relative z-10 flex h-full flex-col justify-end text-white"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)',
                  padding: `${contentPadding}px`,
                }}
              >
                {event.participants?.length ? (
                  <div
                    className="mx-auto flex items-center justify-center"
                    style={{
                      gap: `${avatarGap}px`,
                      marginBottom: `${avatarMarginBottom}px`,
                    }}
                  >
                    {event.participants.map((participant, idx) => (
                      <img
                        alt={`Participant ${idx + 1}`}
                        className="rounded-full object-cover"
                        draggable={false}
                        height={avatarSize}
                        key={`participant-${idx}`}
                        src={participant.avatar}
                        style={{
                          height: `${avatarSize}px`,
                          width: `${avatarSize}px`,
                        }}
                        width={avatarSize}
                      />
                    ))}
                  </div>
                ) : null}
                {event.title ? (
                  <p
                    className="text-center font-semibold"
                    style={{
                      fontSize: `${titleFontSize}px`,
                      lineHeight: BASE_LINE_HEIGHT,
                      marginBottom: `${titleMarginBottom}px`,
                    }}
                  >
                    {event.title}
                  </p>
                ) : null}
                {event.subtitle ? (
                  <p
                    className="text-center opacity-90"
                    style={{
                      fontSize: `${subtitleFontSize}px`,
                      lineHeight: BASE_LINE_HEIGHT,
                    }}
                  >
                    {event.subtitle}
                  </p>
                ) : null}
                <p
                  className="text-center opacity-90"
                  style={{
                    fontSize: `${locationFontSize}px`,
                    lineHeight: BASE_LINE_HEIGHT,
                  }}
                >
                  {event.location}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
