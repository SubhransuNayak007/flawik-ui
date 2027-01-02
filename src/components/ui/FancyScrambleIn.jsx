import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const FancyScrambleIn = forwardRef(function FancyScrambleIn(
  {
    text,
    scrambleSpeed = 40,
    scrambledLetterCount = 3,
    characters = 'abcdefghijklmnopqrstuvwxyz!@#$%^&*_+',
    className = '',
    scrambledClassName = '',
    autoStart = true,
    onStart,
    onComplete,
  },
  ref
) {
  const prefersReducedMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(prefersReducedMotion ? text : '');
  const [visibleCount, setVisibleCount] = useState(prefersReducedMotion ? text.length : 0);
  const [runId, setRunId] = useState(autoStart ? 1 : 0);
  const intervalRef = useRef(null);

  const start = useCallback(() => {
    onStart?.();
    if (prefersReducedMotion) {
      setVisibleCount(text.length);
      setDisplayText(text);
      onComplete?.();
      return;
    }
    setVisibleCount(0);
    setDisplayText('');
    setRunId((n) => n + 1);
  }, [onStart, onComplete, prefersReducedMotion, text]);

  const reset = useCallback(() => {
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    setVisibleCount(0);
    setDisplayText('');
  }, []);

  useImperativeHandle(ref, () => ({ start, reset }), [start, reset]);

  useEffect(() => {
    if (runId === 0 || prefersReducedMotion) return undefined;

    let count = 0;
    let offset = 0;

    intervalRef.current = window.setInterval(() => {
      if (count < text.length) {
        count += 1;
        setVisibleCount(count);
      } else if (offset < scrambledLetterCount) {
        offset += 1;
      } else {
        window.clearInterval(intervalRef.current);
        setDisplayText(text);
        onComplete?.();
        return;
      }

      const remaining = Math.max(0, text.length - count);
      const scrambleLen = Math.min(remaining, scrambledLetterCount);
      const scrambledPart = Array.from({ length: scrambleLen }, () =>
        characters[Math.floor(Math.random() * characters.length)]
      ).join('');
      setDisplayText(text.slice(0, count) + scrambledPart);
    }, scrambleSpeed);

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [runId, text, scrambleSpeed, scrambledLetterCount, characters, onComplete, prefersReducedMotion]);

  const revealed = displayText.slice(0, visibleCount);
  const scrambled = displayText.slice(visibleCount);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="inline-block whitespace-pre-wrap" aria-hidden="true">
        <span className={className}>{revealed}</span>
        <span className={scrambledClassName}>{scrambled}</span>
      </span>
    </>
  );
});

export default FancyScrambleIn;
