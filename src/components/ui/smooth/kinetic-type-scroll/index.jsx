import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  motion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import { useRef } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const ALIGN_ROW_CLASS = {
  center: "justify-center",
  end: "justify-end",
  start: "justify-start"
};
const DEFAULT_SCALE_RANGE = [0.92, 1.18];
const DEFAULT_TRACKING_RANGE = [-0.5, 2.5];
const DEFAULT_WEIGHT_RANGE = [380, 800];
const DEFAULT_LIFT_RANGE = [0, -12];
const DEFAULT_DIM_RANGE = [0.45, 1];
const DEFAULT_STAGGER = 0.12;
const WAVE_MARGIN = 0.14;
const WINDOW_OVERLAP = 1.2;
const MIN_WINDOW = 0.09;
const INTENSITY_MIDPOINT = 1;
const INTENSITY_SCALE = 2;
const SPRING_TRANSITION = {
  bounce: 0,
  duration: 0.32,
  type: "spring"
};
const DEFAULT_OFFSET = ["start 0.9", "end 0.45"];
const KineticWord = ({
  word,
  dimRange,
  index,
  liftRange,
  progress,
  scaleRange,
  shouldReduceMotion,
  stagger,
  total,
  trackingRange,
  weightRange
}) => {
  const gaps = Math.max(1, total - 1);
  const spacing = Math.min(stagger, (1 - 2 * WAVE_MARGIN) / gaps);
  const waveStart = (1 - spacing * gaps) / 2;
  const center = waveStart + spacing * index;
  const halfWindow = Math.max(spacing * WINDOW_OVERLAP, MIN_WINDOW);
  const start = center - halfWindow;
  const end = center + halfWindow;
  const localProgress = useTransform(progress, [start, end], [0, 1], {
    clamp: true
  });
  const intensity = useTransform(
    localProgress,
    (value) => INTENSITY_MIDPOINT - Math.abs(value * INTENSITY_SCALE - 1)
  );
  const rawScale = useTransform(intensity, [0, 1], scaleRange);
  const rawTracking = useTransform(intensity, [0, 1], trackingRange);
  const rawWeight = useTransform(intensity, [0, 1], weightRange);
  const rawLift = useTransform(intensity, [0, 1], liftRange);
  const rawOpacity = useTransform(intensity, [0, 1], dimRange);
  const scale = useSpring(rawScale, SPRING_TRANSITION);
  const trackingValue = useSpring(rawTracking, SPRING_TRANSITION);
  const weight = useSpring(rawWeight, SPRING_TRANSITION);
  const y = useSpring(rawLift, SPRING_TRANSITION);
  const opacity = useSpring(rawOpacity, SPRING_TRANSITION);
  const letterSpacing = useTransform(trackingValue, (value) => `${value}px`);
  const fontVariationSettings = useTransform(
    weight,
    (value) => `"wght" ${Math.round(value)}`
  );
  if (shouldReduceMotion) {
    return <span
      aria-hidden="true"
      className="inline-block"
      style={{ fontVariationSettings: `"wght" ${weightRange[1]}` }}
    >
        {word}
      </span>;
  }
  return <motion.span
    aria-hidden="true"
    className="inline-block will-change-transform"
    style={{ fontVariationSettings, letterSpacing, opacity, scale, y }}
  >
      {word}
    </motion.span>;
};
function KineticTypeScroll({
  words,
  align = "center",
  className,
  container,
  dimRange = DEFAULT_DIM_RANGE,
  liftRange = DEFAULT_LIFT_RANGE,
  offset = DEFAULT_OFFSET,
  scaleRange = DEFAULT_SCALE_RANGE,
  stagger = DEFAULT_STAGGER,
  trackingRange = DEFAULT_TRACKING_RANGE,
  weightRange = DEFAULT_WEIGHT_RANGE
}) {
  const wrapperRef = useRef(null);
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    container,
    offset,
    target: wrapperRef
  });
  return <div
    className={cn(
      // Gaps are in `em` and sized to clear the peak scale: `scale` is a
      // transform, so a magnified word overflows its layout box and a fixed
      // 8px gutter lets the crest collide with its neighbours.
      "flex flex-wrap gap-x-[0.4em] gap-y-[0.18em]",
      ALIGN_ROW_CLASS[align],
      className
    )}
    ref={wrapperRef}
  >
      {
    /* Every glyph below is aria-hidden, so the readable copy lives here. An
       aria-label on this plain div would be dropped by assistive tech. */
  }
      <span className="sr-only">{words.join(" ")}</span>
      {words.map((word, index) => <KineticWord
    dimRange={dimRange}
    index={index}
    key={index}
    liftRange={liftRange}
    progress={scrollYProgress}
    scaleRange={scaleRange}
    shouldReduceMotion={!!shouldReduceMotion}
    stagger={stagger}
    total={words.length}
    trackingRange={trackingRange}
    weightRange={weightRange}
    word={word}
  />)}
    </div>;
}
export {
  KineticTypeScroll as default
};
