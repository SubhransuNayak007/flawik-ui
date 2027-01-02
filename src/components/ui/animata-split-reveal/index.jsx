"use client";
import "../split-reveal.css";
import { SplitRevealImages } from "./images";
import { SplitRevealOverlay } from "./overlay";
import { SplitRevealProgress } from "./progress";
import { SplitRevealProgressCount } from "./progress-count";
import { SplitRevealProgressSlot } from "./progress-slot";
import { SplitRevealProgressTrack } from "./progress-track";
import { SplitRevealRoot } from "./root";
import { SplitRevealShutter } from "./shutter";
import { SplitRevealTask } from "./task";
const SplitReveal = Object.assign(SplitRevealRoot, {
  Overlay: SplitRevealOverlay,
  Shutter: SplitRevealShutter,
  Progress: SplitRevealProgress,
  ProgressTrack: SplitRevealProgressTrack,
  ProgressCount: SplitRevealProgressCount,
  ProgressSlot: SplitRevealProgressSlot,
  Task: SplitRevealTask,
  Images: SplitRevealImages
});
var stdin_default = SplitReveal;
import { useEffect, useState } from "react";
function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);
    const onChange = (e) => setReduced(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return reduced;
}
import { useSplitReveal, useSplitRevealInternal } from "./context";
import { executeTask } from "./execute-task";
import { SplitRevealImages as SplitRevealImages2 } from "./images";
import { SplitRevealOverlay as SplitRevealOverlay2, SplitRevealOverlay as SplitRevealOverlay3 } from "./overlay";
import { preloadImages } from "./preload-images";
import { SplitRevealProgress as SplitRevealProgress2 } from "./progress";
import { SplitRevealProgressCount as SplitRevealProgressCount2 } from "./progress-count";
import { SplitRevealProgressSlot as SplitRevealProgressSlot2 } from "./progress-slot";
import { SplitRevealProgressTrack as SplitRevealProgressTrack2 } from "./progress-track";
import { SplitRevealRoot as SplitRevealRoot2 } from "./root";
import { SplitRevealShutter as SplitRevealShutter2 } from "./shutter";
import { SplitRevealTask as SplitRevealTask2 } from "./task";
export {
  SplitRevealImages2 as SplitRevealImages,
  SplitRevealOverlay2 as SplitRevealOverlay,
  SplitRevealOverlay3 as SplitRevealOverlayFrame,
  SplitRevealProgress2 as SplitRevealProgress,
  SplitRevealProgressCount2 as SplitRevealProgressCount,
  SplitRevealProgressSlot2 as SplitRevealProgressSlot,
  SplitRevealProgressTrack2 as SplitRevealProgressTrack,
  SplitRevealRoot2 as SplitRevealRoot,
  SplitRevealShutter2 as SplitRevealShutter,
  SplitRevealTask2 as SplitRevealTask,
  stdin_default as default,
  executeTask,
  preloadImages,
  usePrefersReducedMotion,
  useSplitReveal,
  useSplitRevealInternal
};
