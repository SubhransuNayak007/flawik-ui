import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { sceneTiming } from "./scene-timing";
const typeEffects = [
  "carousel",
  "cascade",
  "concertina",
  "decrypt",
  "dissolve",
  "elastic",
  "flipbook",
  "pendulum",
  "split",
  "typebar"
];
const segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
const segments = (text) => segmenter ? Array.from(segmenter.segment(text), (part) => ({
  glyph: part.segment,
  id: part.index
})) : Array.from(text, (glyph, id) => ({ glyph, id }));
const letter = (effect, index, length, sign) => {
  const fraction = index / Math.max(1, length - 1);
  const side = fraction - 0.5;
  const parity = index % 2 === 0 ? 1 : -1;
  const random = (index * 17 + 5) % 13 / 12;
  switch (effect) {
    case "carousel":
      return { phase: fraction, to: { rotateY: sign * 88, x: sign * 22 } };
    case "cascade":
      return { phase: fraction, to: { rotate: sign * 12, y: sign * 32 } };
    case "concertina":
      return {
        phase: Math.abs(side) * 2,
        to: { rotateY: parity * 85, x: side * -65 }
      };
    case "decrypt":
      return { phase: random, to: { rotateX: sign * 150, y: parity * 17 } };
    case "dissolve":
      return {
        phase: random,
        to: {
          rotate: (random - 0.5) * 65,
          x: (random - 0.5) * 18,
          y: sign * (12 + random * 16)
        }
      };
    case "elastic":
      return {
        phase: 1 - Math.abs(side) * 2,
        to: { scale: 1.28, x: side * 80 }
      };
    case "flipbook":
      return { phase: fraction, to: { rotateX: sign * 100, y: sign * 16 } };
    case "pendulum":
      return { phase: fraction, to: { rotate: sign * 52, x: sign * 12 } };
    case "split":
      return { phase: Math.abs(side) * 2, to: { y: parity * sign * 26 } };
    default:
      return {
        phase: 1 - fraction,
        to: { rotateZ: sign * 25, x: -sign * 12, y: sign * 20 }
      };
  }
};
const base = {
  opacity: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  rotateZ: 0,
  scale: 1,
  x: 0,
  y: 0
};
function TypeTransition({
  active,
  first,
  second,
  effect = "cascade",
  className,
  playbackRate,
  ...props
}) {
  const { timing } = sceneTiming(useReducedMotion(), playbackRate);
  return <span
    {...props}
    className={cn(
      "relative inline-grid place-items-center whitespace-pre leading-tight",
      className
    )}
  >
      <span className="sr-only">{[first, second][Number(active)]}</span>
      {[false, true].map((after) => {
    const letters = segments(after ? second : first);
    const visible = after === active;
    return <span
      key={after ? "after" : "before"}
      aria-hidden="true"
      className="perspective-dramatic pointer-events-none col-start-1 row-start-1 select-none"
    >
            {letters.map(({ glyph, id }, i) => {
      const { phase, to } = letter(
        effect,
        i,
        letters.length,
        after ? 1 : -1
      );
      return <motion.span
        key={id}
        className="inline-block"
        initial={false}
        style={{
          transformOrigin: effect === "pendulum" ? "50% 0%" : "50% 50%"
        }}
        animate={visible ? base : { ...base, ...to, opacity: 0 }}
        transition={timing(
          (active ? phase : 1 - phase) * 0.65 + (visible ? 0.35 : 0)
        )}
      >
                  {glyph}
                </motion.span>;
    })}
          </span>;
  })}
    </span>;
}
export {
  TypeTransition,
  typeEffects
};
