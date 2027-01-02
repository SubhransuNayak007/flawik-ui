import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const ENTER_EASE = [0.2, 0.8, 0.2, 1];
const EXIT_EASE = [0.4, 0, 0.2, 1];
function ShortSlideRight({
  phrases,
  className = "",
  interval = 2500
}) {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, interval);
    return () => clearInterval(id);
  }, [interval, phrases.length]);
  const words = phrases[index]?.split(" ") ?? [];
  return <span
    aria-live="polite"
    className={cn("relative inline-block overflow-hidden", className)}
  >
      <AnimatePresence
    key={shouldReduceMotion ? "static" : "motion"}
    mode="wait"
  >
        <motion.span
    animate={shouldReduceMotion ? { opacity: 1 } : { filter: "blur(0px)", x: 0 }}
    exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : {
      filter: "blur(1px)",
      opacity: 0,
      transition: { duration: 0.32, ease: EXIT_EASE },
      x: 12
    }}
    initial={shouldReduceMotion ? { opacity: 1 } : { filter: "blur(1.2px)", x: -24 }}
    key={index}
    style={{ display: "inline-flex", flexWrap: "nowrap", gap: "0.25em" }}
    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.52, ease: ENTER_EASE }}
  >
          {words.map((word, i) => <motion.span
    animate={{ opacity: 1 }}
    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
    key={i}
    style={{ display: "inline-block" }}
    transition={shouldReduceMotion ? { duration: 0 } : { delay: i * 0.092, duration: 0.21, ease: ENTER_EASE }}
  >
              {word}
            </motion.span>)}
        </motion.span>
      </AnimatePresence>
    </span>;
}
export {
  ShortSlideRight as default
};
