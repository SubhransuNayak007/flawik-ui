"use client";
import { animate } from "framer-motion";
import * as React from "react";
import { DURATION, EASE_IN_OUT, EASE_OUT } from "../../smooth-lib/animation";
const REVEAL = { duration: DURATION.complex, ease: EASE_OUT };
const REPLACE = {
  duration: DURATION.slow,
  ease: EASE_IN_OUT
};
const TOOLTIP = { duration: DURATION.fast, ease: EASE_OUT };
const HOVER = { duration: DURATION.fast, ease: EASE_OUT };
const STAGGER_MAX_ITEMS = 8;
function staggerDelay(index, step, start = 0) {
  return start + Math.min(Math.max(index, 0), STAGGER_MAX_ITEMS - 1) * step;
}
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (onChange) => {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
function useChartReducedMotion() {
  return React.useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  );
}
function useChartMotion(options = {}) {
  const reduced = useChartReducedMotion();
  const { revealMs, replaceMs } = options;
  return React.useMemo(() => {
    const at = (value, ms) => {
      if (reduced) {
        return { ...value, duration: 0 };
      }
      return ms === void 0 ? value : { ...value, duration: Math.max(0, ms) / 1e3 };
    };
    return {
      hover: at(HOVER),
      reduced,
      replace: at(REPLACE, replaceMs),
      reveal: at(REVEAL, revealMs),
      tooltip: at(TOOLTIP)
    };
  }, [reduced, revealMs, replaceMs]);
}
function useRevealProgress(intent, enabled, replayKey) {
  const instant = !enabled || intent.duration <= 0;
  const [progress, setProgress] = React.useState(instant ? 1 : 0);
  const [replayed, setReplayed] = React.useState(replayKey);
  if (replayed !== replayKey) {
    setReplayed(replayKey);
    setProgress(0);
  }
  React.useEffect(() => {
    if (instant) {
      return;
    }
    const controls = animate(0, 1, {
      duration: intent.duration,
      ease: intent.ease,
      onComplete: () => setProgress(1),
      onUpdate: setProgress
    });
    return () => controls.stop();
  }, [instant, intent.duration, intent.ease, replayKey]);
  return instant ? 1 : progress;
}
function useTweenedNumbers(target, intent) {
  const [current, setCurrent] = React.useState(() => [...target]);
  const fromRef = React.useRef([...target]);
  const controlsRef = React.useRef(null);
  const key = target.join(",");
  React.useEffect(() => {
    controlsRef.current?.stop();
    const from = fromRef.current;
    const to = [...target];
    if (intent.duration <= 0 || from.length !== to.length || from.every((v, i) => v === to[i])) {
      fromRef.current = to;
      setCurrent(to);
      return;
    }
    controlsRef.current = animate(0, 1, {
      duration: intent.duration,
      ease: intent.ease,
      onComplete: () => {
        fromRef.current = to;
      },
      onUpdate: (t) => {
        const next = to.map((v, i) => {
          const a = from[i];
          return Number.isFinite(a) && Number.isFinite(v) ? a + (v - a) * t : v;
        });
        fromRef.current = next;
        setCurrent(next);
      }
    });
    return () => controlsRef.current?.stop();
  }, [key, intent.duration, intent.ease]);
  return current;
}
function useInView(ref) {
  const [inView, setInView] = React.useState(true);
  React.useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting)
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}
export {
  STAGGER_MAX_ITEMS,
  staggerDelay,
  useChartMotion,
  useChartReducedMotion,
  useInView,
  useRevealProgress,
  useTweenedNumbers
};
