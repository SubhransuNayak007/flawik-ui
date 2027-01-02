import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const MULBERRY32_INCREMENT = 1831565813;
const UINT32_DIVISOR = 4294967296;
const createSeededRandom = (seed) => {
  let state = seed;
  return () => {
    state = state + MULBERRY32_INCREMENT | 0;
    let t = Math.imul(state ^ state >>> 15, 1 | state);
    t ^= t + Math.imul(t ^ t >>> 7, 61 | t);
    return ((t ^ t >>> 14) >>> 0) / UINT32_DIVISOR;
  };
};
const DEFAULT_SEED = 1;
const DEFAULT_INTENSITY = 0.6;
const DEFAULT_ROTATION_MAX = 8;
const DEFAULT_STAGGER_SECONDS = 0.03;
const MIN_INTENSITY = 0;
const MAX_INTENSITY = 1;
const DEFAULT_FONTS = [
  "Georgia, 'Times New Roman', serif",
  "'Courier New', Courier, monospace",
  "Impact, 'Arial Narrow Bold', sans-serif",
  "'Brush Script MT', cursive",
  "Verdana, Geneva, sans-serif",
  "'Palatino Linotype', 'Book Antiqua', Palatino, serif"
];
const DEFAULT_PALETTE = [
  "#f1f1f1",
  "#f6f6f6",
  "#e4e4e4",
  "#dddddd",
  "#f0f0f0",
  "#e3e3e3"
];
const SCRAP_TEXT_COLOR = "#1b1b1b";
const FONT_SCALE_BASE = 0.85;
const FONT_SCALE_VARIANCE = 0.5;
const ENTRANCE_OFFSET_BASE = 24;
const ENTRANCE_OFFSET_VARIANCE = 60;
const ENTRANCE_ROTATION_VARIANCE = 30;
const SKEW_MAX = 6;
const JITTER_ROTATION_BASE = 1.5;
const JITTER_ROTATION_VARIANCE = 2.5;
const JITTER_DURATION_MIN_SECONDS = 0.6;
const JITTER_DURATION_VARIANCE_SECONDS = 0.6;
const SPRING_DURATION = 0.25;
const SPRING_BOUNCE = 0.1;
const STATIC_TRANSITION = { duration: 0 };
const JITTER_EASE = [0.645, 0.045, 0.355, 1];
const WHITESPACE_PATTERN = /\s/;
const randomInRange = (rand, min, max) => min + rand() * (max - min);
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const RansomNote = ({
  animate = "assemble",
  className,
  fonts = DEFAULT_FONTS,
  intensity = DEFAULT_INTENSITY,
  palette = DEFAULT_PALETTE,
  rotation = DEFAULT_ROTATION_MAX,
  seed = DEFAULT_SEED,
  stagger = DEFAULT_STAGGER_SECONDS,
  text
}) => {
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const clampedIntensity = clamp(intensity, MIN_INTENSITY, MAX_INTENSITY);
  const scraps = useMemo(() => {
    const rand = createSeededRandom(seed);
    const characters = Array.from(text);
    const fontStack = fonts.length > 0 ? fonts : DEFAULT_FONTS;
    const colorStack = palette.length > 0 ? palette : DEFAULT_PALETTE;
    return characters.map((char) => {
      const isWhitespace = WHITESPACE_PATTERN.test(char);
      const fontFamily = fontStack[Math.floor(rand() * fontStack.length)];
      const backgroundColor = isWhitespace ? void 0 : colorStack[Math.floor(rand() * colorStack.length)];
      const fontScale = FONT_SCALE_BASE + rand() * FONT_SCALE_VARIANCE * clampedIntensity;
      const restRotation = randomInRange(rand, -rotation, rotation) * clampedIntensity;
      const entranceSpread = ENTRANCE_OFFSET_BASE + ENTRANCE_OFFSET_VARIANCE * clampedIntensity;
      const entranceOffsetX = randomInRange(
        rand,
        -entranceSpread,
        entranceSpread
      );
      const entranceOffsetY = randomInRange(
        rand,
        -entranceSpread,
        entranceSpread
      );
      const entranceRotation = randomInRange(
        rand,
        -ENTRANCE_ROTATION_VARIANCE,
        ENTRANCE_ROTATION_VARIANCE
      ) * clampedIntensity;
      const skew = randomInRange(rand, -SKEW_MAX, SKEW_MAX) * clampedIntensity;
      const jitterRotation = JITTER_ROTATION_BASE + rand() * JITTER_ROTATION_VARIANCE * clampedIntensity;
      const jitterDuration = JITTER_DURATION_MIN_SECONDS + rand() * JITTER_DURATION_VARIANCE_SECONDS;
      return {
        backgroundColor,
        char,
        entranceOffsetX,
        entranceOffsetY,
        entranceRotation,
        fontFamily,
        fontScale,
        isWhitespace,
        jitterDuration,
        jitterRotation,
        rotation: restRotation,
        skew
      };
    });
  }, [text, seed, clampedIntensity, fonts, palette, rotation]);
  const words = [];
  for (const [index, scrap] of scraps.entries()) {
    const word = words.at(-1);
    if (!word || scrap.isWhitespace || word.letters[0].isWhitespace) {
      words.push({ letters: [scrap], start: index });
    } else {
      word.letters.push(scrap);
    }
  }
  return <div className={cn("relative inline-block", className)}>
      <span className="sr-only">{text}</span>
      <div
    aria-hidden="true"
    className="flex flex-wrap items-baseline leading-none"
  >
        {words.map(({ letters, start }) => <span
    key={start}
    className="inline-flex max-w-full flex-wrap items-baseline"
  >
            {letters.map((scrap, offset) => {
    const index = start + offset;
    const restState = {
      opacity: 1,
      rotate: scrap.rotation,
      x: 0,
      y: 0
    };
    let initial = restState;
    let animateState = restState;
    let transition = STATIC_TRANSITION;
    if (!shouldReduceMotion && animate === "assemble") {
      initial = {
        opacity: 0,
        rotate: scrap.rotation + scrap.entranceRotation,
        x: scrap.entranceOffsetX,
        y: scrap.entranceOffsetY
      };
      animateState = restState;
      transition = {
        bounce: SPRING_BOUNCE,
        delay: index * stagger,
        duration: SPRING_DURATION,
        type: "spring"
      };
    } else if (!shouldReduceMotion && animate === "jitter") {
      initial = restState;
      animateState = {
        rotate: [
          scrap.rotation - scrap.jitterRotation,
          scrap.rotation + scrap.jitterRotation
        ]
      };
      transition = {
        delay: index * stagger,
        duration: scrap.jitterDuration,
        ease: JITTER_EASE,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "mirror"
      };
    }
    return <motion.span
      animate={animateState}
      className={cn(
        "inline-block select-none whitespace-pre",
        !scrap.isWhitespace && "rounded-sm px-1 py-0.5 shadow-sm ring-1 ring-black/10"
      )}
      initial={initial}
      key={index}
      style={{
        backgroundColor: scrap.backgroundColor,
        color: scrap.isWhitespace ? void 0 : SCRAP_TEXT_COLOR,
        fontFamily: scrap.fontFamily,
        fontSize: `${scrap.fontScale}em`,
        skewX: scrap.skew,
        transformOrigin: "50% 50%"
      }}
      transition={transition}
    >
                  {scrap.char}
                </motion.span>;
  })}
          </span>)}
      </div>
    </div>;
};
var stdin_default = RansomNote;
export {
  createSeededRandom,
  stdin_default as default
};
