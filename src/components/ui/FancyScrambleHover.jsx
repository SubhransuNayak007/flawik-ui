import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FancyScrambleHover({
  text,
  scrambleSpeed = 45,
  maxIterations = 10,
  useOriginalCharsOnly = false,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*_+',
  className = '',
  scrambledClassName = '',
  sequential = false,
  revealDirection = 'start',
  ...props
}) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovering, setIsHovering] = useState(false);
  const [isScrambling, setIsScrambling] = useState(false);
  const revealedRef = useRef(new Set());
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isHovering || prefersReducedMotion) return undefined;

    let currentIteration = 0;
    const revealed = revealedRef.current;
    revealed.clear();

    const availableChars = useOriginalCharsOnly
      ? Array.from(new Set(text.split(''))).filter((c) => c !== ' ')
      : characters.split('');

    const getNextIndex = () => {
      const len = text.length;
      if (revealDirection === 'end') return len - 1 - revealed.size;
      if (revealDirection === 'center') {
        const middle = Math.floor(len / 2);
        const offset = Math.floor(revealed.size / 2);
        const nextIdx = revealed.size % 2 === 0 ? middle + offset : middle - offset - 1;
        if (nextIdx >= 0 && nextIdx < len && !revealed.has(nextIdx)) return nextIdx;
        for (let i = 0; i < len; i += 1) {
          if (!revealed.has(i)) return i;
        }
        return 0;
      }
      return revealed.size;
    };

    const shuffleText = () => {
      if (useOriginalCharsOnly) {
        const positions = text.split('').map((char, i) => ({
          char,
          isSpace: char === ' ',
          index: i,
          isRevealed: revealed.has(i),
        }));
        const pool = positions.filter((p) => !p.isSpace && !p.isRevealed).map((p) => p.char);
        for (let i = pool.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        let idx = 0;
        return positions
          .map((p) => {
            if (p.isSpace) return ' ';
            if (p.isRevealed) return text[p.index];
            return pool[idx++] || text[p.index];
          })
          .join('');
      }
      return text
        .split('')
        .map((char, i) => {
          if (char === ' ') return ' ';
          if (revealed.has(i)) return text[i];
          return availableChars[Math.floor(Math.random() * availableChars.length)];
        })
        .join('');
    };

    const interval = window.setInterval(() => {
      setIsScrambling(true);
      if (sequential) {
        if (revealed.size < text.length) {
          revealed.add(getNextIndex());
          setDisplayText(shuffleText());
        } else {
          window.clearInterval(interval);
          setIsScrambling(false);
          setDisplayText(text);
        }
      } else {
        setDisplayText(shuffleText());
        currentIteration += 1;
        if (currentIteration >= maxIterations) {
          window.clearInterval(interval);
          setIsScrambling(false);
          setDisplayText(text);
        }
      }
    }, scrambleSpeed);

    return () => window.clearInterval(interval);
  }, [
    isHovering,
    text,
    characters,
    scrambleSpeed,
    useOriginalCharsOnly,
    sequential,
    revealDirection,
    maxIterations,
    prefersReducedMotion,
  ]);

  const handleLeave = () => {
    setIsHovering(false);
    setIsScrambling(false);
    revealedRef.current.clear();
    setDisplayText(text);
  };

  return (
    <motion.span
      onHoverStart={() => setIsHovering(true)}
      onHoverEnd={handleLeave}
      className={`inline-block whitespace-pre-wrap ${className}`}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {displayText.split('').map((char, index) => {
          const isRevealedOrDone = revealedRef.current.has(index) || !isScrambling || !isHovering;
          return (
            <span key={index} className={isRevealedOrDone ? '' : scrambledClassName}>
              {char}
            </span>
          );
        })}
      </span>
    </motion.span>
  );
}
