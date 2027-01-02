import React, { useCallback, useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function getScrollParent(node) {
  let element = node?.parentElement ?? null;
  while (element && element !== document.body && element !== document.documentElement) {
    const overflowY = getComputedStyle(element).overflowY;
    if (overflowY === 'auto' || overflowY === 'scroll') {
      return element;
    }
    element = element.parentElement;
  }
  return null;
}

/**
 * AnimataStackedSections — sticky-card deck that scales covered panes smoothly as the next pane pins.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataStackedSections({
  children,
  withDramaEffect = true,
  stackOffset = 48,
  paneGap = 'gap-2',
  scrollRunway = '0px',
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const deckRef = useRef(null);
  const cardRefs = useRef([]);
  const contentRefs = useRef([]);

  const items = React.Children.toArray(children);
  const total = items.length;
  cardRefs.current.length = total;
  contentRefs.current.length = total;

  const scaleAtDepth = useCallback(
    (cardIndex) => {
      const reverseIndex = total - (cardIndex - 1);
      return 1.1 - 0.1 * reverseIndex;
    },
    [total],
  );

  useEffect(() => {
    if (!withDramaEffect || total === 0 || reduceMotion) {
      return;
    }

    const deck = deckRef.current;
    if (!deck) return;

    const scroller = getScrollParent(deck);
    let frame = 0;
    let ratio = 1;

    const topOf = (card, containerTop) =>
      (card.getBoundingClientRect().top - containerTop) / ratio;

    const isNextCardPinned = (cardIndex, containerTop) => {
      const nextCard = cardRefs.current[cardIndex + 1];
      if (!nextCard) return false;
      return topOf(nextCard, containerTop) <= (cardIndex + 1) * stackOffset + 1;
    };

    const update = () => {
      frame = 0;
      ratio = deck.offsetWidth > 0 ? deck.getBoundingClientRect().width / deck.offsetWidth : 1;
      const containerTop = scroller ? scroller.getBoundingClientRect().top : 0;

      for (let i = 0; i < total; i++) {
        const card = cardRefs.current[i];
        const content = contentRefs.current[i];
        if (!card || !content) continue;

        const endScale = scaleAtDepth(i + 1);
        const covered = isNextCardPinned(i, containerTop);

        if (covered) {
          content.dataset.stackedCovered = '';
          content.style.transform = `scale(${endScale})`;
          continue;
        }

        delete content.dataset.stackedCovered;

        const nextCard = cardRefs.current[i + 1];
        if (!nextCard) {
          content.style.transform = '';
          continue;
        }

        const pinnedTop = (i + 1) * stackOffset;
        const offset = topOf(nextCard, containerTop) - pinnedTop;
        const rowH = card.offsetHeight > 0 ? card.offsetHeight : 1;
        const distance = Math.max(rowH - pinnedTop, 1);
        const progress = clamp(1 - offset / distance, 0, 1);
        const scale = 1 + (endScale - 1) * progress;
        content.style.transform = progress <= 0.001 ? '' : `scale(${scale})`;
      }
    };

    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();
    const target = scroller ?? window;
    target.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      target.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      for (const content of contentRefs.current) {
        if (content) {
          delete content.dataset.stackedCovered;
          content.style.transform = '';
        }
      }
    };
  }, [total, stackOffset, withDramaEffect, scaleAtDepth, reduceMotion]);

  if (total === 0) return null;

  const gapClass = paneGap === false ? undefined : paneGap;

  return (
    <div
      ref={deckRef}
      data-stacked-deck=""
      className={cn('flex w-full flex-col', gapClass, className)}
      style={{
        '--numcards': total,
        '--stacked-top-offset': `${stackOffset}px`,
        paddingBottom: `calc(${total} * ${stackOffset}px)`,
      }}
    >
      {items.map((child, index) => {
        const key = React.isValidElement(child) && child.key != null ? child.key : `pane-${index}`;
        const cardIndex = index + 1;

        return (
          <div
            key={key}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            data-stacked-card=""
            className="sticky top-0 w-full"
            style={{
              '--index': cardIndex,
              zIndex: cardIndex,
              paddingTop: `calc(${cardIndex} * var(--stacked-top-offset))`,
            }}
          >
            <div
              ref={(el) => {
                contentRefs.current[index] = el;
              }}
              data-stacked-content=""
              className="min-h-0 origin-[50%_0%]"
            >
              {child}
            </div>
          </div>
        );
      })}
      {scrollRunway !== '0px' ? (
        <div
          aria-hidden="true"
          className="w-full shrink-0"
          style={{ height: scrollRunway }}
          data-stacked-runway=""
        />
      ) : null}
    </div>
  );
}
