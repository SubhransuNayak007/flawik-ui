import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
const PATTERNS = {
  border: [
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1]
  ],
  breathing: [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
  ],
  chaos: [
    [1, 0, 1],
    [0, 1, 0],
    [1, 0, 0]
  ],
  // Patterns
  checkerboard: [
    [1, 0, 1],
    [0, 1, 0],
    [1, 0, 1]
  ],
  corners: [
    [1, 0, 1],
    [0, 0, 0],
    [1, 0, 1]
  ],
  // Corners
  "corners-only": [
    [1, 0, 1],
    [0, 0, 0],
    [1, 0, 1]
  ],
  "corners-sync": [
    [1, 0, 1],
    [0, 0, 0],
    [1, 0, 1]
  ],
  // Shapes
  cross: [
    [0, 1, 0],
    [1, 1, 1],
    [0, 1, 0]
  ],
  "diagonal-bl": [
    [0, 0, 0],
    [1, 1, 0],
    [1, 1, 0]
  ],
  "diagonal-br": [
    [0, 0, 0],
    [0, 1, 1],
    [0, 1, 1]
  ],
  // Diagonal quadrants
  "diagonal-tl": [
    [1, 1, 0],
    [1, 1, 0],
    [0, 0, 0]
  ],
  "diagonal-tr": [
    [0, 1, 1],
    [0, 1, 1],
    [0, 0, 0]
  ],
  diamond: [
    [0, 1, 0],
    [1, 0, 1],
    [0, 1, 0]
  ],
  "duo-diag": [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
  ],
  // Duo (two cells)
  "duo-h": [
    [0, 0, 0],
    [1, 1, 0],
    [0, 0, 0]
  ],
  "duo-v": [
    [0, 1, 0],
    [0, 1, 0],
    [0, 0, 0]
  ],
  // Edge
  "edge-cw": [
    [1, 1, 1],
    [0, 0, 0],
    [0, 0, 0]
  ],
  // Frame
  frame: [
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1]
  ],
  "frame-sync": [
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1]
  ],
  heartbeat: [
    [0, 1, 0],
    [1, 1, 1],
    [0, 1, 0]
  ],
  "L-bl": [
    [0, 0, 0],
    [1, 0, 0],
    [1, 1, 0]
  ],
  "L-br": [
    [0, 0, 0],
    [0, 0, 1],
    [0, 1, 1]
  ],
  // L-shapes
  "L-tl": [
    [1, 1, 0],
    [1, 0, 0],
    [0, 0, 0]
  ],
  "L-tr": [
    [0, 1, 1],
    [0, 0, 1],
    [0, 0, 0]
  ],
  // Diagonals
  "line-diag-1": [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
  ],
  "line-diag-2": [
    [0, 0, 1],
    [0, 1, 0],
    [1, 0, 0]
  ],
  "line-h-bot": [
    [0, 0, 0],
    [0, 0, 0],
    [1, 1, 1]
  ],
  "line-h-mid": [
    [0, 0, 0],
    [1, 1, 1],
    [0, 0, 0]
  ],
  // Horizontal lines
  "line-h-top": [
    [1, 1, 1],
    [0, 0, 0],
    [0, 0, 0]
  ],
  // Vertical lines
  "line-v-left": [
    [1, 0, 0],
    [1, 0, 0],
    [1, 0, 0]
  ],
  "line-v-mid": [
    [0, 1, 0],
    [0, 1, 0],
    [0, 1, 0]
  ],
  "line-v-right": [
    [0, 0, 1],
    [0, 0, 1],
    [0, 0, 1]
  ],
  "plus-full": [
    [0, 1, 0],
    [1, 1, 1],
    [0, 1, 0]
  ],
  // Plus
  "plus-hollow": [
    [0, 1, 0],
    [1, 0, 1],
    [0, 1, 0]
  ],
  // Rain
  rain: [
    [0, 1, 0],
    [0, 1, 0],
    [0, 0, 0]
  ],
  "rain-rev": [
    [0, 0, 0],
    [0, 1, 0],
    [0, 1, 0]
  ],
  "ripple-in": [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
  ],
  // Ripple
  "ripple-out": [
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1]
  ],
  "rows-alt": [
    [1, 1, 1],
    [0, 0, 0],
    [1, 1, 1]
  ],
  // Snake
  snake: [
    [1, 1, 0],
    [0, 1, 0],
    [0, 0, 0]
  ],
  "snake-rev": [
    [0, 0, 0],
    [0, 1, 0],
    [0, 1, 1]
  ],
  "solo-bl": [
    [0, 0, 0],
    [0, 0, 0],
    [1, 0, 0]
  ],
  "solo-br": [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 1]
  ],
  // Solo (single cell)
  "solo-center": [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
  ],
  "solo-tl": [
    [1, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
  ],
  "solo-tr": [
    [0, 0, 1],
    [0, 0, 0],
    [0, 0, 0]
  ],
  sparkle: [
    [1, 0, 1],
    [0, 1, 0],
    [1, 0, 1]
  ],
  // Sparse
  "sparse-1": [
    [1, 0, 0],
    [0, 0, 1],
    [0, 1, 0]
  ],
  "sparse-2": [
    [0, 1, 0],
    [1, 0, 0],
    [0, 0, 1]
  ],
  "sparse-3": [
    [0, 0, 1],
    [0, 1, 0],
    [1, 0, 0]
  ],
  "spiral-ccw": [
    [1, 1, 1],
    [1, 0, 0],
    [1, 0, 0]
  ],
  // Spirals
  "spiral-cw": [
    [1, 1, 1],
    [0, 0, 1],
    [0, 0, 1]
  ],
  // Stripes
  "stripes-h": [
    [1, 1, 1],
    [0, 0, 0],
    [1, 1, 1]
  ],
  "stripes-v": [
    [1, 0, 1],
    [1, 0, 1],
    [1, 0, 1]
  ],
  "T-bot": [
    [0, 0, 0],
    [0, 1, 0],
    [1, 1, 1]
  ],
  "T-left": [
    [1, 0, 0],
    [1, 1, 0],
    [1, 0, 0]
  ],
  "T-right": [
    [0, 0, 1],
    [0, 1, 1],
    [0, 0, 1]
  ],
  // T-shapes
  "T-top": [
    [1, 1, 1],
    [0, 1, 0],
    [0, 0, 0]
  ],
  twinkle: [
    [1, 0, 0],
    [0, 0, 1],
    [0, 1, 0]
  ],
  // Effects
  waterfall: [
    [1, 1, 0],
    [0, 0, 0],
    [0, 0, 0]
  ],
  "wave-bt": [
    [0, 0, 0],
    [1, 1, 1],
    [1, 1, 1]
  ],
  // Waves
  "wave-lr": [
    [1, 1, 0],
    [1, 1, 0],
    [1, 1, 0]
  ],
  "wave-rl": [
    [0, 1, 1],
    [0, 1, 1],
    [0, 1, 1]
  ],
  "wave-tb": [
    [1, 1, 1],
    [1, 1, 1],
    [0, 0, 0]
  ],
  "x-shape": [
    [1, 0, 1],
    [0, 1, 0],
    [1, 0, 1]
  ]
};
const COLORS = {
  amber: "#c1c1c1",
  blue: "#a5a5a5",
  green: "#b8b8b8",
  red: "#8e8e8e",
  white: "#f5f5f4"
};
const SIZES = {
  lg: 48,
  md: 32,
  sm: 24,
  xl: 64
};
const SPEEDS = {
  fast: 400,
  normal: 800,
  slow: 1500
};
const resolvePattern = (pattern) => {
  if (!pattern) {
    return PATTERNS["plus-hollow"];
  }
  if (typeof pattern === "string") {
    return PATTERNS[pattern] ?? PATTERNS["plus-hollow"];
  }
  return pattern;
};
const resolveColor = (color) => {
  if (!color) {
    return COLORS.white;
  }
  return COLORS[color] ?? color;
};
const resolveSize = (size) => {
  if (size === void 0) {
    return SIZES.md;
  }
  if (typeof size === "number") {
    return size;
  }
  return SIZES[size] ?? SIZES.md;
};
const GridCell = ({
  active,
  color,
  cellSize,
  animationDelay,
  mode,
  cycleDuration,
  shouldReduceMotion,
  rounded
}) => {
  const glowSize = cellSize * 0.8;
  const borderRadius = rounded ? "50%" : void 0;
  const shadow = `0 0 ${glowSize * 0.3}px color-mix(in srgb, ${color} 45%, transparent), 0 0 ${glowSize * 0.8}px color-mix(in srgb, ${color} 18%, transparent)`;
  if (!active) {
    return <div
      aria-hidden="true"
      style={{
        height: cellSize,
        width: cellSize
      }}
    />;
  }
  if (shouldReduceMotion) {
    return <div
      aria-hidden="true"
      style={{
        backgroundColor: color,
        borderRadius,
        boxShadow: shadow,
        height: cellSize,
        width: cellSize
      }}
    />;
  }
  const pulseAnimation = {
    opacity: [0.4, 1, 0.4],
    scale: [0.95, 1, 0.95]
  };
  const staggerAnimation = {
    opacity: [0, 1, 1, 0],
    scale: [0.8, 1, 1, 0.8]
  };
  return <motion.div
    animate={mode === "stagger" ? staggerAnimation : pulseAnimation}
    aria-hidden="true"
    style={{
      backgroundColor: color,
      borderRadius,
      boxShadow: shadow,
      height: cellSize,
      width: cellSize
    }}
    transition={{
      delay: mode === "stagger" ? animationDelay : 0,
      duration: cycleDuration / 1e3,
      ease: [0.645, 0.045, 0.355, 1],
      repeat: Number.POSITIVE_INFINITY,
      times: mode === "stagger" ? [0, 0.2, 0.8, 1] : void 0
    }}
  />;
};
const GridLoader = ({
  pattern,
  mode = "pulse",
  sequence,
  speed = "normal",
  color,
  size,
  blur,
  gap: gapProp,
  label = "Loading",
  rounded,
  static: isStatic,
  className
}) => {
  const shouldReduceMotion = useReducedMotion();
  const root = useRef(null);
  const [sequenceIndex, setSequenceIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const sizeInPx = Math.max(3, resolveSize(size));
  const gapSize = Math.max(0, Math.min(gapProp ?? 0, (sizeInPx - 3) / 2));
  const cellSize = (sizeInPx - gapSize * 2) / 3;
  const resolvedColor = resolveColor(color);
  const cycleDuration = SPEEDS[speed] ?? SPEEDS.normal;
  const disableAnimation = isStatic || shouldReduceMotion || !visible;
  useEffect(() => {
    const node = root.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) {
        setVisible(entry.isIntersecting);
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (mode !== "sequence" || !sequence || sequence.length === 0) {
      return;
    }
    if (disableAnimation) {
      return;
    }
    const interval = setInterval(() => {
      setSequenceIndex((prev) => (prev + 1) % sequence.length);
    }, cycleDuration);
    return () => clearInterval(interval);
  }, [mode, sequence, cycleDuration, disableAnimation]);
  const currentGrid = useMemo(() => {
    if (mode === "sequence" && sequence && sequence.length > 0) {
      return resolvePattern(sequence[sequenceIndex % sequence.length]);
    }
    return resolvePattern(pattern);
  }, [mode, sequence, sequenceIndex, pattern]);
  const cells = currentGrid.flat();
  const staggerDelays = useMemo(() => {
    if (mode !== "stagger") {
      return cells.map(() => 0);
    }
    const activeCells = cells.reduce((acc, cell, idx) => {
      if (cell === 1) {
        acc.push(idx);
      }
      return acc;
    }, []);
    const delayPerCell = cycleDuration / 1e3 / (activeCells.length + 2);
    return cells.map((cell, idx) => {
      if (cell === 0) {
        return 0;
      }
      const activeIndex = activeCells.indexOf(idx);
      return activeIndex * delayPerCell;
    });
  }, [cells, mode, cycleDuration]);
  const cellKeys = ["tl", "tm", "tr", "ml", "mm", "mr", "bl", "bm", "br"];
  return <div
    aria-label={label}
    className={cn("grid grid-cols-3", className)}
    ref={root}
    role="status"
    style={{
      filter: blur ? `blur(${blur}px)` : void 0,
      gap: gapSize,
      height: sizeInPx,
      width: sizeInPx
    }}
  >
      {cells.map((active, idx) => <GridCell
    active={active === 1}
    animationDelay={staggerDelays[idx]}
    cellSize={cellSize}
    color={resolvedColor}
    cycleDuration={cycleDuration}
    key={cellKeys[idx]}
    mode={mode}
    rounded={rounded}
    shouldReduceMotion={disableAnimation}
  />)}
    </div>;
};
var stdin_default = GridLoader;
export {
  COLORS,
  PATTERNS,
  SIZES,
  stdin_default as default
};
