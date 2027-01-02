import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const STAGGER_S = 0.078;
function SharedAxisY({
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
  const words = (phrases[index] ?? "").split(" ");
  return <span
    aria-live="polite"
    className={cn("inline-flex flex-wrap gap-x-[0.25em]", className)}
  >
      <AnimatePresence
    key={shouldReduceMotion ? "static" : "motion"}
    mode="wait"
  >
        <motion.span
    className="inline-flex flex-wrap gap-x-[0.25em]"
    key={index}
  >
          {words.map((word, i) => <motion.span
    animate={{ opacity: 1 }}
    exit={shouldReduceMotion ? { opacity: 0, transition: { duration: 0 } } : {
      opacity: 0,
      transition: { delay: i * STAGGER_S, duration: 0 }
    }}
    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
    key={i}
    style={{ display: "inline-block" }}
    transition={shouldReduceMotion ? { duration: 0 } : { delay: i * STAGGER_S, duration: 0 }}
  >
              {word}
            </motion.span>)}
        </motion.span>
      </AnimatePresence>
    </span>;
}
export {
  SharedAxisY as default
};
