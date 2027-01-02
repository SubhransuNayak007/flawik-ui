import React, { forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function splitIntoCharacters(text) {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), ({ segment }) => segment);
  }
  return Array.from(text);
}

const FancyVerticalCutReveal = forwardRef(function FancyVerticalCutReveal(
  {
    children,
    reverse = false,
    transition = { type: 'spring', stiffness: 190, damping: 22 },
    splitBy = 'words',
    staggerDuration = 0.14,
    staggerFrom = 'first',
    containerClassName = '',
    wordLevelClassName = '',
    elementLevelClassName = '',
    onClick,
    onStart,
    onComplete,
    autoStart = true,
    ...props
  },
  ref
) {
  const containerRef = useRef(null);
  const text = typeof children === 'string' ? children : String(children ?? '');
  const [isAnimating, setIsAnimating] = useState(autoStart);
  const prefersReducedMotion = useReducedMotion();

  const elements = useMemo(() => {
    const words = text.split(' ');
    if (splitBy === 'characters') {
      return words.map((word, i) => ({
        characters: splitIntoCharacters(word),
        needsSpace: i !== words.length - 1,
      }));
    }
    const parts =
      splitBy === 'words'
        ? words
        : splitBy === 'lines'
          ? text.split('\n')
          : text.split(splitBy);
    return parts.map((el, i) => ({
      characters: [el],
      needsSpace: i !== parts.length - 1,
    }));
  }, [text, splitBy]);

  const totalCount = useMemo(
    () => elements.reduce((sum, w) => sum + w.characters.length, 0),
    [elements]
  );

  const getStaggerDelay = useCallback(
    (index) => {
      if (staggerFrom === 'last') return (totalCount - 1 - index) * staggerDuration;
      if (staggerFrom === 'center') {
        return Math.abs(Math.floor(totalCount / 2) - index) * staggerDuration;
      }
      if (staggerFrom === 'random') {
        const pseudo = ((index * 7 + 3) % Math.max(1, totalCount));
        return pseudo * staggerDuration * 0.6;
      }
      if (typeof staggerFrom === 'number') return Math.abs(staggerFrom - index) * staggerDuration;
      return index * staggerDuration;
    },
    [totalCount, staggerFrom, staggerDuration]
  );

  const startAnimation = useCallback(() => {
    setIsAnimating(false);
    window.requestAnimationFrame(() => {
      setIsAnimating(true);
      onStart?.();
    });
  }, [onStart]);

  useImperativeHandle(
    ref,
    () => ({
      startAnimation,
      reset: () => setIsAnimating(false),
    }),
    [startAnimation]
  );

  const variants = {
    hidden: { y: prefersReducedMotion ? '0%' : reverse ? '-100%' : '100%' },
    visible: (i) => ({
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            ...transition,
            delay: (transition?.delay || 0) + getStaggerDelay(i),
          },
    }),
  };

  return (
    <span
      ref={containerRef}
      onClick={onClick}
      className={`flex flex-wrap whitespace-pre-wrap ${splitBy === 'lines' ? 'flex-col' : ''} ${containerClassName}`}
      {...props}
    >
      <span className="sr-only">{text}</span>
      {elements.map((wordObj, wordIndex, array) => {
        const prevCount = array
          .slice(0, wordIndex)
          .reduce((sum, w) => sum + w.characters.length, 0);

        return (
          <span
            key={wordIndex}
            aria-hidden="true"
            className={`inline-flex overflow-hidden ${wordLevelClassName}`}
          >
            {wordObj.characters.map((char, charIndex) => {
              const totalIndex = prevCount + charIndex;
              return (
                <span key={charIndex} className={`relative inline-flex overflow-hidden ${elementLevelClassName}`}>
                  <motion.span
                    custom={totalIndex}
                    initial="hidden"
                    animate={isAnimating ? 'visible' : 'hidden'}
                    variants={variants}
                    onAnimationComplete={
                      totalIndex === totalCount - 1 ? () => onComplete?.() : undefined
                    }
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
            {wordObj.needsSpace && <span className="whitespace-pre"> </span>}
          </span>
        );
      })}
    </span>
  );
});

export default FancyVerticalCutReveal;
