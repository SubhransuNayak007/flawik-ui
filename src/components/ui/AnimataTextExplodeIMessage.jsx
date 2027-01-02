import React, { useCallback, useEffect, useRef } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const containerVariants = {
  initial: { opacity: 1, translateY: 0, transition: { duration: 0.5 }, letterSpacing: '0px' },
  shrink: { scale: 0.85, letterSpacing: '-0.05em' },
  jitter: {
    x: [0, -3, 3, -3, 3, 0],
    y: [0, -2, 2, -2, 2, 0],
    transition: { duration: 0.5, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: 'easeInOut' },
  },
  explode: { scale: [0.7, 0.9, 1], opacity: [1, 0.7, 0], letterSpacing: '0px', transition: { times: [0, 0.9, 1] } },
  end: { scale: 1, letterSpacing: '0px', translateY: 36 },
};

const createExplosion = ({ index, total }) => {
  const direction = index % 2 === 0 ? -1 : 1;
  const x = (((index * 37) % 100) / 100) * Math.min(10 * total, 140) * direction;
  const radius = Math.min(total * 4, 72);
  const angle = (index / Math.max(1, total - 1)) * Math.PI;
  const y = radius * -Math.sin(angle);
  const rotation = (((index * 53) % 180) + 40) * direction;

  return {
    translateX: [0, x * 0.5, x * 0.7, x],
    translateY: [0, y, -y / 5, 0, 5],
    rotate: [0, rotation * 0.4, rotation * 0.8, rotation],
    scale: [0.9, 1.15, 1.25, 1.1],
    opacity: [1, 0.8, 0.5, 0],
  };
};

const characterVariants = {
  jitter: () => ({
    x: [0, -2, 2, 0],
    y: [0, -2, 2, 0],
    transition: { duration: 0.45, times: [0, 0.33, 0.66, 1], ease: 'easeInOut' },
  }),
  shrink: { scale: 1.08 },
  explode: createExplosion,
  end: { translateY: 0, translateX: 0, rotate: 0, scale: 1 },
  initial: { opacity: 1 },
};

const splitText = (text) => String(text).split(/(?:)/u);

/**
 * AnimataTextExplodeIMessage — shrink, jitter, and scatter-explode character sequence with spring reassembly.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataTextExplodeIMessage({
  text = 'Miso',
  mode = 'hover',
  className = '',
}) {
  const characters = splitText(text);
  const controls = useAnimationControls();
  const isPlaying = useRef(false);
  const reduceMotion = useReducedMotion();

  const animateSequence = useCallback(async () => {
    if (reduceMotion) return;
    await Promise.all([
      controls.start('shrink', { duration: 0.7, ease: 'easeOut' }),
      controls.start('jitter', { delay: 0.08 }),
    ]);
    await controls.start('explode', {});
    await controls.start('end');
    await controls.start('initial', { delay: 0.35, duration: 0.8, type: 'spring' });

    if (mode === 'loop') {
      requestAnimationFrame(() => animateSequence());
    } else {
      isPlaying.current = false;
    }
  }, [mode, controls, reduceMotion]);

  useEffect(() => {
    if (!characters.length || mode === 'hover' || reduceMotion) return undefined;
    animateSequence();
    return undefined;
  }, [characters.length, mode, animateSequence, reduceMotion]);

  const trigger = () => {
    if (mode === 'hover' && !isPlaying.current && !reduceMotion) {
      isPlaying.current = true;
      animateSequence();
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      animate={controls}
      onPointerDown={trigger}
      onMouseEnter={trigger}
      className={cn(
        'flex cursor-pointer items-center justify-center text-3xl font-semibold tracking-normal text-[var(--text-primary)]',
        className,
      )}
    >
      {characters.map((char, index) => (
        <motion.span
          key={index}
          variants={characterVariants}
          custom={{ index, total: characters.length }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
      <span className="sr-only">{text}</span>
    </motion.div>
  );
}
