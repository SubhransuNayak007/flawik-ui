import React from "react";
"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const DURATION_S = 0.7;
const MS = 1e3;
const TEXT_RUN = /\S+|\s+/gu;
const EASE = [0.2, 0.8, 0.2, 1];
function PerCharacterRise({
  children,
  className = "",
  delay = 0,
  stagger = 24,
  triggerOnView = false
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const play = (!triggerOnView || inView) && !shouldReduceMotion;
  const runs = Array.from(children.matchAll(TEXT_RUN));
  return <span className={className} ref={ref}>
      <span className="sr-only">{children}</span>
      {runs.map((run) => <span
    aria-hidden="true"
    className="inline-block max-w-full"
    key={run.index}
  >
          {Array.from(run[0], (char, index) => <motion.span
    animate={play ? { opacity: 1, y: 0 } : void 0}
    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 }}
    key={`${shouldReduceMotion ? "static" : "motion"}-${index}`}
    style={{ display: "inline-block", whiteSpace: "pre" }}
    transition={shouldReduceMotion ? { duration: 0 } : {
      delay: (delay + (run.index + index) * stagger) / MS,
      duration: DURATION_S,
      ease: EASE
    }}
  >
              {char === " " ? "\xA0" : String(char)}
            </motion.span>)}
        </span>)}
    </span>;
}
export {
  PerCharacterRise as default
};
