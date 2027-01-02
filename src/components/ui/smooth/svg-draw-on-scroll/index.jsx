import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef
} from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const SPRING_CONFIG = { damping: 28, mass: 0.4, stiffness: 240 };
const DEFAULT_OFFSET = ["start 0.9", "end 0.6"];
const DEFAULT_VIEW_BOX = "0 0 100 100";
const DEFAULT_STROKE_WIDTH = 2;
const DEFAULT_STROKE = "currentColor";
const MARKER_KEY_SLICE = 8;
const FULL_PROGRESS = 1;
const clampUnit = (value) => Math.min(1, Math.max(0, value));
const DrawPath = ({
  d,
  progress,
  range,
  stroke,
  strokeWidth
}) => {
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const pathLength = useTransform(
    progress,
    range,
    shouldReduceMotion ? [1, 1] : [0, 1]
  );
  return <motion.path
    d={d}
    fill="none"
    pathLength={1}
    stroke={stroke}
    strokeLinecap="round"
    strokeWidth={strokeWidth}
    style={{ pathLength }}
  />;
};
function SvgDrawOnScroll({
  path,
  paths,
  viewBox = DEFAULT_VIEW_BOX,
  strokeWidth = DEFAULT_STROKE_WIDTH,
  stroke = DEFAULT_STROKE,
  marker,
  offset = DEFAULT_OFFSET,
  container,
  once = false,
  className
}) {
  const ref = useRef(null);
  const measureRef = useRef(null);
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const maxProgressRef = useRef(0);
  const pathList = useMemo(() => {
    if (paths && paths.length > 0) {
      return paths;
    }
    return path ? [path] : [];
  }, [paths, path]);
  const combinedD = useMemo(() => pathList.join(" "), [pathList]);
  const { scrollYProgress } = useScroll({ container, offset, target: ref });
  const monotonicProgress = useTransform(scrollYProgress, (latest) => {
    if (!once) {
      return latest;
    }
    maxProgressRef.current = Math.max(maxProgressRef.current, latest);
    return maxProgressRef.current;
  });
  const spring = useSpring(monotonicProgress, SPRING_CONFIG);
  const markerX = useMotionValue(0);
  const markerY = useMotionValue(0);
  const syncMarker = useCallback(
    (latest) => {
      const pathElement = measureRef.current;
      const wrapper = ref.current;
      if (!(pathElement && wrapper)) {
        return;
      }
      const totalLength = pathElement.getTotalLength();
      const matrix = pathElement.getScreenCTM();
      if (!(totalLength && matrix)) {
        return;
      }
      const progress = shouldReduceMotion ? FULL_PROGRESS : clampUnit(latest);
      const point = pathElement.getPointAtLength(progress * totalLength);
      const screenPoint = new DOMPoint(point.x, point.y).matrixTransform(
        matrix
      );
      const rect = wrapper.getBoundingClientRect();
      markerX.set(screenPoint.x - rect.left);
      markerY.set(screenPoint.y - rect.top);
    },
    [markerX, markerY, shouldReduceMotion]
  );
  useMotionValueEvent(spring, "change", syncMarker);
  useEffect(() => {
    const wrapper = ref.current;
    if (!(marker && combinedD && wrapper)) {
      return;
    }
    syncMarker(spring.get());
    const observer = new ResizeObserver(() => syncMarker(spring.get()));
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [marker, combinedD, spring, syncMarker]);
  return <div className={cn("relative", className)} ref={ref}>
      <svg
    aria-hidden="true"
    className="h-full w-full"
    fill="none"
    preserveAspectRatio="xMidYMid meet"
    viewBox={viewBox}
    xmlns="http://www.w3.org/2000/svg"
  >
        {pathList.map((d, pos) => ({
    d,
    id: `svg-draw-on-scroll-path-${pos}-${d.slice(0, MARKER_KEY_SLICE)}`,
    range: [pos / pathList.length, (pos + 1) / pathList.length]
  })).map(({ d, id, range }) => <DrawPath
    d={d}
    key={id}
    progress={spring}
    range={range}
    stroke={stroke}
    strokeWidth={strokeWidth}
  />)}
        {
    /* Never painted — it exists only so the marker has a single, stable
       geometry to measure against, including across multiple paths. */
  }
        {marker && combinedD ? <path d={combinedD} fill="none" ref={measureRef} stroke="none" /> : null}
      </svg>
      {marker && combinedD ? <motion.div
    aria-hidden="true"
    className="pointer-events-none absolute top-0 left-0"
    style={{ x: markerX, y: markerY }}
  >
          <div className="-translate-x-1/2 -translate-y-1/2">{marker}</div>
        </motion.div> : null}
    </div>;
}
export {
  SvgDrawOnScroll as default
};
