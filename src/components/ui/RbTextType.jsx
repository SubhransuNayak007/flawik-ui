import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function RbTextType({
  phrases = [
    'Miso is inspecting the bookshelf.',
    'Biscuit found a warm keyboard.',
    'Nori cataloged forty-two components.',
  ],
  typingSpeed = 48,
  deletingSpeed = 26,
  pauseMs = 1350,
  className = '',
}) {
  const reduced = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(reduced ? phrases[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  const current = phrases[phraseIndex % phrases.length] || '';

  useEffect(() => {
    if (reduced) return;

    let timer;
    if (!deleting && charCount < current.length) {
      timer = setTimeout(() => setCharCount((c) => c + 1), typingSpeed);
    } else if (!deleting && charCount >= current.length) {
      timer = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && charCount > 0) {
      timer = setTimeout(() => setCharCount((c) => c - 1), deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((idx) => (idx + 1) % phrases.length);
      }, 180);
    }

    return () => clearTimeout(timer);
  }, [charCount, current.length, deleting, deletingSpeed, pauseMs, phrases.length, reduced, typingSpeed]);

  const visible = reduced ? phrases[0] : current.slice(0, charCount);

  return (
    <span className={`inline-flex items-center font-semibold tracking-tight text-[var(--text-primary)] ${className}`}>
      <span>{visible}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1.1em] w-[2px] animate-pulse bg-[var(--component-accent,#007aff)]"
      />
    </span>
  );
}
