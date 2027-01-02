import React, { useEffect, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

const CHOREOGRAPHY = [
  { delay: 0.19, direction: -1 },
  { delay: 0.04, direction: 1 },
  { delay: 0, direction: -1 },
  { delay: 0.13, direction: 1 },
];
const PANEL_WIDTH = 0.25;
const LEAVES = ['west', 'inner-west', 'inner-east', 'east'];
const EASE_IN_OUT = [0.645, 0.045, 0.355, 1];
const cn = (...args) => args.filter(Boolean).join(' ');

function atlasHinges(progress) {
  let x = 0;
  let z = 0;
  const leaves = CHOREOGRAPHY.map(({ direction, delay }) => {
    const t = Math.max(0, Math.min(1, (progress - delay) / (1 - delay)));
    const degrees = direction * (76 * (1 - t) ** 1.15);
    const angle = (degrees * Math.PI) / 180;
    const leaf = { degrees, x, z };
    x += PANEL_WIDTH * Math.cos(angle);
    z -= PANEL_WIDTH * Math.sin(angle);
    return leaf;
  });
  const [, , spine] = leaves;
  return leaves.map((leaf) => ({
    ...leaf,
    x: leaf.x - x / 2 + 0.5,
    z: leaf.z - spine.z,
  }));
}

function Leaf({ index, pose, src }) {
  const transform = useTransform(pose, (panels) => {
    const { degrees, x, z } = panels[index];
    return `translate3d(${400 * x}%,0,${100 * z}px) rotateY(${degrees}deg)`;
  });
  const shadow = useTransform(
    pose,
    (panels) => (Math.abs(panels[index].degrees) / 76) * (index % 2 ? 0.41 : 0.13),
  );
  return (
    <motion.span className="absolute inset-y-0 left-0 w-1/4 origin-left" style={{ transform }}>
      <span className="absolute inset-0 overflow-hidden bg-[var(--surface)]">
        <img
          alt=""
          className="absolute inset-y-0 h-full w-[400%] max-w-none object-cover"
          draggable={false}
          src={src}
          style={{ left: `${-100 * index}%` }}
        />
        <motion.span className="absolute inset-0 bg-gradient-to-r from-black/20 to-black" style={{ opacity: shadow }} />
        {index > 0 ? (
          <motion.span className="absolute inset-y-0 left-0 w-px bg-[var(--text-primary)]" style={{ opacity: shadow }} />
        ) : null}
      </span>
    </motion.span>
  );
}

/**
 * SmoothFoldingAtlas — four-panel accordion map/print that unfolds flat
 * on press with realistic crease shading.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFoldingAtlas({
  className = '',
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  type = 'button',
  src = '/images/cats/moon-cat.jpg',
  ...props
}) {
  const reduced = Boolean(useReducedMotion());
  const [local, setLocal] = useState(defaultPressed);
  const active = pressed ?? local;
  const position = useMotionValue(active ? 1 : 0);

  useEffect(() => {
    const target = Number(active);
    if (reduced) {
      position.set(target);
      return undefined;
    }
    const playback = animate(position, target, { duration: 0.45, ease: EASE_IN_OUT });
    return () => playback.stop();
  }, [active, position, reduced]);

  const pose = useTransform(position, atlasHinges);
  const shadow = useTransform(pose, (panels) => (0.5 - panels[0].x) * 2);
  const pitch = useTransform(position, [0, 1], [16, 0]);
  const flat = useTransform(position, [0.98, 1], [0, 1]);

  return (
    <button
      {...props}
      type={type}
      aria-pressed={active}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          setLocal(!active);
          onPressedChange?.(!active);
        }
      }}
      className={cn(
        'relative aspect-[1.54] w-[320px] max-w-full shrink-0 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 [perspective:900px]">
        <motion.span
          className="absolute inset-x-1 bottom-0 h-3 rounded-full bg-black/30 blur-md"
          style={{ scaleX: shadow }}
        />
        <motion.span className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX: pitch }}>
          {LEAVES.map((leaf, index) => (
            <Leaf index={index} key={leaf} pose={pose} src={src} />
          ))}
          <motion.img
            alt=""
            className="absolute inset-0 size-full object-cover [transform:translateZ(0.1px)]"
            draggable={false}
            src={src}
            style={{ opacity: flat }}
          />
        </motion.span>
      </span>
    </button>
  );
}
