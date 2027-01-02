import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

function splitIntoCharacters(text) {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), ({ segment }) => segment);
  }
  return Array.from(text);
}

const FancyTextRotate = forwardRef(function FancyTextRotate(
  {
    texts = ['Flawik', 'Library'],
    as: Component = 'span',
    transition = { type: 'spring', damping: 25, stiffness: 300 },
    initial = { y: '100%', opacity: 0 },
    animate = { y: 0, opacity: 1 },
    exit = { y: '-120%', opacity: 0 },
    animatePresenceMode = 'wait',
    animatePresenceInitial = false,
    rotationInterval = 2200,
    staggerDuration = 0.025,
    staggerFrom = 'first',
    loop = true,
    auto = true,
    splitBy = 'characters',
    onNext,
    mainClassName = '',
    splitLevelClassName = '',
    elementLevelClassName = '',
    ...props
  },
  ref
) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const elements = useMemo(() => {
    const currentText = texts[currentTextIndex] || '';
    if (splitBy === 'characters') {
      const words = currentText.split(' ');
      return words.map((word, i) => ({
        characters: splitIntoCharacters(word),
        needsSpace: i !== words.length - 1,
      }));
    }
    const parts =
      splitBy === 'words'
        ? currentText.split(' ')
        : splitBy === 'lines'
          ? currentText.split('\n')
          : currentText.split(splitBy);
    return parts.map((el, i) => ({
      characters: [el],
      needsSpace: i !== parts.length - 1,
    }));
  }, [texts, currentTextIndex, splitBy]);

  const getStaggerDelay = useCallback(
    (index, totalChars) => {
      if (staggerFrom === 'last') return (totalChars - 1 - index) * staggerDuration;
      if (staggerFrom === 'center') {
        return Math.abs(Math.floor(totalChars / 2) - index) * staggerDuration;
      }
      if (typeof staggerFrom === 'number') return Math.abs(staggerFrom - index) * staggerDuration;
      return index * staggerDuration;
    },
    [staggerFrom, staggerDuration]
  );

  const handleIndexChange = useCallback(
    (newIndex) => {
      setCurrentTextIndex(newIndex);
      onNext?.(newIndex);
    },
    [onNext]
  );

  const next = useCallback(() => {
    const nextIdx =
      currentTextIndex === texts.length - 1
        ? loop
          ? 0
          : currentTextIndex
        : currentTextIndex + 1;
    if (nextIdx !== currentTextIndex) handleIndexChange(nextIdx);
  }, [currentTextIndex, texts.length, loop, handleIndexChange]);

  const previous = useCallback(() => {
    const prevIdx =
      currentTextIndex === 0 ? (loop ? texts.length - 1 : 0) : currentTextIndex - 1;
    if (prevIdx !== currentTextIndex) handleIndexChange(prevIdx);
  }, [currentTextIndex, texts.length, loop, handleIndexChange]);

  const jumpTo = useCallback(
    (index) => {
      const valid = Math.max(0, Math.min(index, texts.length - 1));
      if (valid !== currentTextIndex) handleIndexChange(valid);
    },
    [texts.length, currentTextIndex, handleIndexChange]
  );

  const reset = useCallback(() => {
    if (currentTextIndex !== 0) handleIndexChange(0);
  }, [currentTextIndex, handleIndexChange]);

  useImperativeHandle(ref, () => ({ next, previous, jumpTo, reset }), [
    next,
    previous,
    jumpTo,
    reset,
  ]);

  useEffect(() => {
    if (!auto) return undefined;
    const intervalId = window.setInterval(next, rotationInterval);
    return () => window.clearInterval(intervalId);
  }, [next, rotationInterval, auto]);

  const totalChars = elements.reduce((sum, w) => sum + w.characters.length, 0);

  return (
    <Component
      className={`relative inline-flex flex-wrap whitespace-pre-wrap ${mainClassName}`}
      {...props}
    >
      <span className="sr-only">{texts[currentTextIndex]}</span>
      <AnimatePresence mode={animatePresenceMode} initial={animatePresenceInitial}>
        <motion.span
          key={currentTextIndex}
          className={`flex flex-wrap ${splitBy === 'lines' ? 'w-full flex-col' : ''}`}
          aria-hidden="true"
        >
          {elements.map((wordObj, wordIndex, array) => {
            const prevCount = array
              .slice(0, wordIndex)
              .reduce((sum, w) => sum + w.characters.length, 0);

            return (
              <span key={wordIndex} className={`inline-flex ${splitLevelClassName}`}>
                {wordObj.characters.map((char, charIndex) => (
                  <span key={charIndex} className="inline-flex overflow-hidden">
                    <motion.span
                      initial={prefersReducedMotion ? { opacity: 0 } : initial}
                      animate={prefersReducedMotion ? { opacity: 1 } : animate}
                      exit={prefersReducedMotion ? { opacity: 0 } : exit}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.1 }
                          : {
                              ...transition,
                              delay: getStaggerDelay(prevCount + charIndex, totalChars),
                            }
                      }
                      className={`inline-block ${elementLevelClassName}`}
                    >
                      {char}
                    </motion.span>
                  </span>
                ))}
                {wordObj.needsSpace && <span className="whitespace-pre"> </span>}
              </span>
            );
          })}
        </motion.span>
      </AnimatePresence>
    </Component>
  );
});

export default FancyTextRotate;
