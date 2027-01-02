import { useEffect, useState } from "react";
import { exitFallbackMs, spring } from "./springs";
const SPRING_DEFAULT = {
  bounce: 0.1,
  duration: 0.25,
  type: "spring"
};
const SPRING_SNAPPY = {
  bounce: 0,
  duration: 0.2,
  type: "spring"
};
const EASE_OUT = [0.23, 1, 0.32, 1];
const EASE_IN_OUT = [0.645, 0.045, 0.355, 1];
const DURATION_INSTANT = { duration: 0 };
const DURATION = {
  complex: 0.4,
  default: 0.25,
  fast: 0.15,
  slow: 0.3
};
const OVERLAY_ENTER = {
  opacity: 1,
  scale: 1,
  y: 0
};
const OVERLAY_ENTER_INITIAL = {
  opacity: 0,
  scale: 0.97,
  y: 6
};
const OVERLAY_EXIT = {
  opacity: 0,
  scale: 0.97,
  y: 6
};
const OVERLAY_TRANSITION = SPRING_DEFAULT;
const PRESS_SCALE = 0.97;
const PRESS_SCALE_DEEP = 0.94;
const PRESS_TRANSITION = {
  duration: DURATION.fast,
  ease: EASE_OUT
};
const FOCUS_RING_TRANSITION = "box-shadow 0.15s cubic-bezier(0.23, 1, 0.32, 1)";
const LOOP_CLASS = "will-change-transform";
const LOOP_REPEAT_DELAY = {
  progress: 0.2,
  pulse: 0.6,
  shimmer: 0.3,
  spin: 0
};
const loopTransition = (transition, repeatDelay = 0) => ({
  ...transition,
  repeat: Number.POSITIVE_INFINITY,
  repeatDelay,
  repeatType: "loop"
});
const EASE_LINEAR = [0, 0, 1, 1];
const useLoopInView = (ref, { observeParent = false } = {}) => {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const element = ref.current;
    const target = observeParent ? element?.parentElement ?? element : element;
    if (!target || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      const latest = entries.at(-1);
      if (latest) {
        setInView(latest.isIntersecting);
      }
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [ref, observeParent]);
  return inView;
};
export {
  DURATION,
  DURATION_INSTANT,
  EASE_IN_OUT,
  EASE_LINEAR,
  EASE_OUT,
  FOCUS_RING_TRANSITION,
  LOOP_CLASS,
  LOOP_REPEAT_DELAY,
  OVERLAY_ENTER,
  OVERLAY_ENTER_INITIAL,
  OVERLAY_EXIT,
  OVERLAY_TRANSITION,
  PRESS_SCALE,
  PRESS_SCALE_DEEP,
  PRESS_TRANSITION,
  SPRING_DEFAULT,
  SPRING_SNAPPY,
  exitFallbackMs,
  loopTransition,
  spring,
  useLoopInView
};
