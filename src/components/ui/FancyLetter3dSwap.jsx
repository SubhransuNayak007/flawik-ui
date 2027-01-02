import React, { useCallback, useMemo, useState } from 'react';
import { useAnimate, useReducedMotion } from 'framer-motion';

function splitIntoCharacters(text) {
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), ({ segment }) => segment);
  }
  return Array.from(text);
}

function CharBox({ char, frontFaceClassName = '', secondFaceClassName = '', rotateDirection }) {
  const secondFaceTransform =
    rotateDirection === 'top'
      ? 'rotateX(-90deg) translateZ(0.5lh)'
      : rotateDirection === 'bottom'
        ? 'rotateX(90deg) translateZ(0.5lh)'
        : 'rotateY(90deg) translateZ(0.5ch)';

  const frontTransform =
    rotateDirection === 'top' || rotateDirection === 'bottom'
      ? 'translateZ(0.5lh)'
      : 'translateZ(0.5ch)';

  const boxBaseTransform =
    rotateDirection === 'top' || rotateDirection === 'bottom'
      ? 'translateZ(-0.5lh)'
      : 'translateZ(-0.5ch)';

  return (
    <span
      className="fancy-3d-char-box relative inline-block [transform-style:preserve-3d]"
      style={{ transform: boxBaseTransform }}
    >
      <span
        className={`relative inline-block h-[1lh] backface-hidden ${frontFaceClassName}`}
        style={{ transform: frontTransform }}
      >
        {char}
      </span>
      <span
        className={`absolute top-0 left-0 inline-block h-[1lh] backface-hidden ${secondFaceClassName}`}
        style={{ transform: secondFaceTransform }}
      >
        {char}
      </span>
    </span>
  );
}

export default function FancyLetter3dSwap({
  children,
  as: Component = 'p',
  mainClassName = '',
  frontFaceClassName = '',
  secondFaceClassName = '',
  staggerDuration = 0.04,
  staggerFrom = 'first',
  transition = { type: 'spring', damping: 28, stiffness: 300 },
  rotateDirection = 'top',
  ...props
}) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [scope, animate] = useAnimate();
  const prefersReducedMotion = useReducedMotion();

  const text = useMemo(() => (typeof children === 'string' ? children : String(children ?? '')), [children]);

  const words = useMemo(() => {
    const parts = text.split(' ');
    return parts.map((word, i) => ({
      characters: splitIntoCharacters(word),
      needsSpace: i !== parts.length - 1,
    }));
  }, [text]);

  const rotationTransform =
    rotateDirection === 'top'
      ? 'rotateX(90deg)'
      : rotateDirection === 'bottom'
        ? 'rotateX(-90deg)'
        : rotateDirection === 'left'
          ? 'rotateY(90deg)'
          : 'rotateY(-90deg)';

  const getStaggerDelay = useCallback(
    (index, total) => {
      if (staggerFrom === 'last') return (total - 1 - index) * staggerDuration;
      if (staggerFrom === 'center') return Math.abs(Math.floor(total / 2) - index) * staggerDuration;
      if (typeof staggerFrom === 'number') return Math.abs(staggerFrom - index) * staggerDuration;
      return index * staggerDuration;
    },
    [staggerFrom, staggerDuration]
  );

  const handleHoverStart = useCallback(async () => {
    if (isAnimating || prefersReducedMotion) return;
    setIsAnimating(true);

    const totalChars = words.reduce((sum, w) => sum + w.characters.length, 0);
    const delays = Array.from({ length: totalChars }, (_, i) => getStaggerDelay(i, totalChars));

    await animate(
      '.fancy-3d-char-box',
      { transform: rotationTransform },
      { ...transition, delay: (i) => delays[i] || 0 }
    );
    await animate('.fancy-3d-char-box', { transform: 'rotateX(0deg) rotateY(0deg)' }, { duration: 0 });
    setIsAnimating(false);
  }, [isAnimating, prefersReducedMotion, words, getStaggerDelay, animate, rotationTransform, transition]);

  return (
    <Component
      ref={scope}
      onMouseEnter={handleHoverStart}
      className={`relative flex flex-wrap [perspective:600px] ${mainClassName}`}
      {...props}
    >
      <span className="sr-only">{text}</span>
      {words.map((wordObj, wordIndex) => (
        <span key={wordIndex} className="inline-flex" aria-hidden="true">
          {wordObj.characters.map((char, charIndex) => (
            <CharBox
              key={charIndex}
              char={char}
              frontFaceClassName={frontFaceClassName}
              secondFaceClassName={secondFaceClassName}
              rotateDirection={rotateDirection}
            />
          ))}
          {wordObj.needsSpace && <span className="whitespace-pre"> </span>}
        </span>
      ))}
    </Component>
  );
}
