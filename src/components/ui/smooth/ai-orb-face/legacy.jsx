import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  motion,
  useAnimationControls,
  useReducedMotion,
  useSpring
} from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { EASE_LINEAR } from "../../smooth-lib/animation";
import { useAmplitudeValue } from "../ai-core";
import { SiriOrbSurface } from "../siri-orb";
const VIEWBOX = 100;
const CENTER = VIEWBOX / 2;
const EYE_OFFSET = 16;
const EYE_Y = 44;
const EYE_WIDTH = 11;
const EYE_HEIGHT = 26;
const EYE_RADIUS = 5.5;
const GAZE_RANGE = 5.5;
const GAZE_FALLOFF = 220;
const EASE_OUT = [0.23, 1, 0.32, 1];
const EASE_IN = [0.4, 0, 1, 1];
const SPIRAL = "M0 0C-0.6 -4 5 -5 6 -0.6C7 4.5 1 8 -4 6C-9 4.5 -9.5 -2 -6 -6";
const BLINK_MIN_MS = 3200;
const BLINK_EXTRA_MS = 2600;
const DOUBLE_BLINK_CHANCE = 0.25;
const SACCADE_MIN_MS = 700;
const SACCADE_EXTRA_MS = 700;
const SACCADE_TARGETS = [
  { x: -1, y: -1 },
  { x: 1, y: -1 },
  { x: -0.6, y: -0.4 },
  { x: 0.8, y: -0.9 }
];
const EYE = (h, w = 1, rotate = 0, dy = 0) => ({
  dy,
  h,
  rotate,
  w
});
const symmetric = (h, w = 1, rotate = 0, dy = 0) => ({
  left: EYE(h, w, rotate, dy),
  right: EYE(h, w, -rotate, dy)
});
const EXPRESSIONS = {
  /** Wide. Paying attention. */
  alert: symmetric(1.2, 1.05, 0, -1),
  /** Eyes shut, curved down. Reads as content rather than asleep. */
  content: symmetric(0.16, 1.25, 0, 2),
  /** Both eyes tilted inward. */
  cross: symmetric(0.85, 1, 18),
  /** Flat dashes. Unimpressed. */
  deadpan: symmetric(0.14, 1.35),
  /** One eye narrowed. The face is not convinced. */
  doubtful: { left: EYE(1, 1), right: EYE(0.45, 1.1, -14) },
  /** Narrowed and level. Working on it. */
  focused: symmetric(0.55, 1.05),
  /** Resting. */
  neutral: symmetric(1),
  /** Small and high. Caught off guard. */
  surprised: symmetric(0.5, 0.55, 0, -3),
  /** One shut, one open. */
  wink: { left: EYE(1, 1), right: EYE(0.12, 1.2, 0, 2) }
};
const STATE_EXPRESSION = {
  done: "content",
  error: "cross",
  idle: "neutral",
  listening: "alert",
  streaming: "focused",
  thinking: "doubtful"
};
const DEFAULT_COLORS = {
  body: "oklch(65% 0.23 350)",
  bodyEdge: "oklch(83% 0.15 350)",
  feature: "oklch(98% 0.02 345)"
};
const AIOrbFace = ({
  "aria-label": ariaLabel,
  amplitude,
  className,
  colors,
  gaze = true,
  expression,
  size = 128,
  state = "idle"
}) => {
  const shouldReduceMotion = useReducedMotion();
  const amplitudeValue = useAmplitudeValue(amplitude);
  const finalColors = { ...DEFAULT_COLORS, ...colors };
  const svgRef = useRef(null);
  const leftLid = useAnimationControls();
  const rightLid = useAnimationControls();
  const bodyControls = useAnimationControls();
  const gazeX = useSpring(0, { damping: 26, stiffness: 220 });
  const gazeY = useSpring(0, { damping: 26, stiffness: 220 });
  const resolvedSize = typeof size === "number" ? `${size}px` : size;
  const isHappy = state === "done";
  const useHappyArcs = isHappy && !expression;
  const isThinking = state === "thinking";
  const isListening = state === "listening";
  const isBroken = state === "error";
  const eyesOpen = !isBroken;
  const active = (() => {
    if (typeof expression === "object") {
      return expression;
    }
    if (expression) {
      return EXPRESSIONS[expression];
    }
    return EXPRESSIONS[STATE_EXPRESSION[state] ?? "neutral"];
  })();
  const mountedRef = useRef(false);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);
  const blink = useCallback(
    async (double = false) => {
      const closeT = { duration: 0.07, ease: EASE_IN };
      const openT = { duration: 0.16, ease: EASE_OUT };
      if (!mountedRef.current) {
        return;
      }
      await Promise.all([
        leftLid.start({ scaleY: 0.08 }, closeT),
        rightLid.start({ scaleY: 0.08 }, closeT)
      ]);
      if (!mountedRef.current) {
        return;
      }
      await Promise.all([
        leftLid.start({ scaleY: 1 }, double ? closeT : openT),
        rightLid.start({ scaleY: 1 }, double ? closeT : openT)
      ]);
      if (double) {
        await blink(false);
      }
    },
    [leftLid, rightLid]
  );
  useEffect(() => {
    if (shouldReduceMotion || !eyesOpen || useHappyArcs) {
      return;
    }
    let timeout;
    let mounted = true;
    const schedule = () => {
      timeout = setTimeout(
        () => {
          if (mounted) {
            blink(Math.random() < DOUBLE_BLINK_CHANCE);
          }
          schedule();
        },
        BLINK_MIN_MS + Math.random() * BLINK_EXTRA_MS
      );
    };
    schedule();
    return () => {
      mounted = false;
      clearTimeout(timeout);
    };
  }, [blink, eyesOpen, shouldReduceMotion, useHappyArcs]);
  useEffect(() => {
    if (!gaze || shouldReduceMotion || isThinking || !eyesOpen) {
      return;
    }
    const recenter = () => {
      gazeX.set(0);
      gazeY.set(0);
    };
    const handle = (event) => {
      const svg = svgRef.current;
      if (!svg || event.pointerType !== "mouse") {
        return;
      }
      const rect = svg.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy);
      const proximity = Math.max(
        0,
        1 - (distance - GAZE_FALLOFF) / GAZE_FALLOFF
      );
      const gain = GAZE_RANGE * Math.min(1, proximity) / Math.max(GAZE_FALLOFF / 2, distance);
      gazeX.set(dx * gain);
      gazeY.set(dy * gain);
    };
    const leave = (event) => {
      if (!event.relatedTarget) {
        recenter();
      }
    };
    window.addEventListener("pointermove", handle, { passive: true });
    window.addEventListener("pointerout", leave);
    window.addEventListener("blur", recenter);
    return () => {
      window.removeEventListener("pointermove", handle);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", recenter);
      recenter();
    };
  }, [gaze, gazeX, gazeY, isThinking, eyesOpen, shouldReduceMotion]);
  useEffect(() => {
    if (!isThinking || shouldReduceMotion) {
      return;
    }
    let timeout;
    let mounted = true;
    let index = 0;
    const schedule = () => {
      timeout = setTimeout(
        () => {
          if (!mounted) {
            return;
          }
          const target = SACCADE_TARGETS[index % SACCADE_TARGETS.length];
          index += 1;
          gazeX.set(target.x * GAZE_RANGE);
          gazeY.set(target.y * GAZE_RANGE);
          schedule();
        },
        SACCADE_MIN_MS + Math.random() * SACCADE_EXTRA_MS
      );
    };
    schedule();
    return () => {
      mounted = false;
      clearTimeout(timeout);
    };
  }, [gazeX, gazeY, isThinking, shouldReduceMotion]);
  useEffect(() => {
    if (!isBroken) {
      return;
    }
    gazeX.set(0);
    gazeY.set(0);
    if (shouldReduceMotion) {
      return;
    }
    bodyControls.start(
      { rotate: [0, -11, 9, -7, 5, -3, 0], x: [0, -5, 4, -3, 2, -1, 0] },
      { duration: 1.05, ease: [0.45, 0, 0.55, 1] }
    );
  }, [bodyControls, gazeX, gazeY, isBroken, shouldReduceMotion]);
  useEffect(() => {
    if (!isHappy || shouldReduceMotion) {
      return;
    }
    bodyControls.start(
      {
        scaleX: [1, 1.08, 0.94, 1.04, 0.99, 1],
        scaleY: [1, 0.9, 1.08, 0.95, 1.02, 1],
        y: [0, 3, -9, 0, -3, 0]
      },
      { duration: 0.85, ease: EASE_OUT, times: [0, 0.12, 0.4, 0.62, 0.82, 1] }
    );
  }, [bodyControls, isHappy, shouldReduceMotion]);
  useEffect(() => {
    if (shouldReduceMotion || !isListening) {
      return;
    }
    const unsubscribe = amplitudeValue.on("change", (level) => {
      bodyControls.set({ scale: 1 + level * 0.07, y: -level * 2 });
    });
    return unsubscribe;
  }, [amplitudeValue, bodyControls, isListening, shouldReduceMotion]);
  useEffect(() => {
    if (!(isListening || !mountedRef.current)) {
      bodyControls.set({ scale: 1, y: 0 });
    }
  }, [bodyControls, isListening]);
  const renderEye = (side) => {
    const shape = side === -1 ? active.left : active.right;
    const controls = side === -1 ? leftLid : rightLid;
    const width = EYE_WIDTH * shape.w;
    const height = EYE_HEIGHT * shape.h;
    const x = CENTER + side * EYE_OFFSET - width / 2;
    const y = EYE_Y + (EYE_HEIGHT - height) / 2 + (shape.dy ?? 0);
    const cx = x + width / 2;
    const cy = y + height / 2;
    return <motion.rect
      animate={controls}
      fill={finalColors.feature}
      height={Math.max(height, 0.5)}
      initial={{ scaleY: 1 }}
      rx={Math.min(EYE_RADIUS * shape.w, Math.max(height, 0.5) / 2)}
      style={{
        rotate: shape.rotate ?? 0,
        transformOrigin: `${cx}px ${cy}px`,
        x: gazeX,
        y: gazeY
      }}
      transition={shouldReduceMotion ? { duration: 0 } : { bounce: 0.1, duration: 0.25, type: "spring" }}
      width={width}
      x={x}
      y={y}
    />;
  };
  const renderDizzyEye = (side) => <motion.path
    animate={shouldReduceMotion ? void 0 : { rotate: 360 * side }}
    d={SPIRAL}
    fill="none"
    stroke={finalColors.feature}
    strokeLinecap="round"
    strokeWidth={3}
    style={{
      scale: 1.5,
      x: CENTER + side * EYE_OFFSET,
      y: EYE_Y + EYE_HEIGHT / 2
    }}
    transition={{
      duration: 2.4,
      ease: EASE_LINEAR,
      repeat: Number.POSITIVE_INFINITY
    }}
  />;
  const renderHappyEye = (side) => {
    const x = CENTER + side * EYE_OFFSET;
    return <motion.path
      d={`M${x - 5} 55 Q${x} 42 ${x + 5} 55`}
      fill="none"
      stroke={finalColors.feature}
      strokeLinecap="round"
      strokeWidth={7}
      style={{ x: gazeX, y: gazeY }}
    />;
  };
  return <div
    className={cn("relative block", className)}
    style={{
      height: resolvedSize,
      width: resolvedSize
    }}
  >
      <motion.div
    animate={bodyControls}
    aria-hidden="true"
    className="absolute inset-[2%]"
  >
        <SiriOrbSurface
    amplitude={amplitudeValue}
    colors={{
      bg: finalColors.bodyEdge,
      c1: finalColors.body,
      c2: finalColors.bodyEdge,
      c3: `color-mix(in oklab, ${finalColors.body} 68%, oklch(56% 0.19 347))`,
      c4: `color-mix(in oklab, ${finalColors.bodyEdge} 78%, ${finalColors.body})`
    }}
    size="100%"
    state={state}
  />
      </motion.div>
      <motion.svg
    animate={bodyControls}
    aria-hidden={ariaLabel ? void 0 : true}
    aria-label={ariaLabel}
    className="pointer-events-none absolute inset-0 block size-full overflow-visible"
    ref={svgRef}
    role={ariaLabel ? "img" : void 0}
    style={{ filter: "drop-shadow(0 1px 1px hsl(0 0% 0% / 0.38))" }}
    viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
  >
        <title>{ariaLabel ?? "AI assistant character"}</title>

        {!isBroken && (useHappyArcs ? renderHappyEye(-1) : renderEye(-1))}
        {!isBroken && (useHappyArcs ? renderHappyEye(1) : renderEye(1))}
        {isBroken && renderDizzyEye(-1)}
        {isBroken && renderDizzyEye(1)}
      </motion.svg>
    </div>;
};
var stdin_default = AIOrbFace;
export {
  EXPRESSIONS,
  stdin_default as default
};
