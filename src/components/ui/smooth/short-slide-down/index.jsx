import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const BUILD_EASE = [0.2, 0.8, 0.2, 1];
const EXIT_EASE = [0.4, 0, 0.2, 1];
function ShortSlideDown({
  phrases,
  className = "",
  interval = 2500
}) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [wordCount, setWordCount] = useState(1);
  const [exiting, setExiting] = useState(false);
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const [holdInitialPhrase, setHoldInitialPhrase] = useState(shouldReduceMotion);
  const currentPhrase = phrases[phraseIndex] ?? "";
  const words = currentPhrase.split(" ");
  useEffect(() => {
    if (shouldReduceMotion || holdInitialPhrase) {
      const holdId2 = setTimeout(() => {
        setHoldInitialPhrase(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }, interval);
      return () => clearTimeout(holdId2);
    }
    setWordCount(1);
    setExiting(false);
    const buildTimers = [];
    for (let i = 1; i < words.length; i++) {
      buildTimers.push(
        setTimeout(() => {
          setWordCount(i + 1);
        }, i * 500)
      );
    }
    const totalBuild = (words.length - 1) * 500 + 360;
    const holdId = setTimeout(() => {
      setExiting(true);
      buildTimers.push(
        setTimeout(() => {
          setPhraseIndex((prev) => (prev + 1) % phrases.length);
          setWordCount(1);
          setExiting(false);
        }, 320 + 180)
      );
    }, totalBuild + interval);
    buildTimers.push(holdId);
    return () => {
      for (const t of buildTimers) {
        clearTimeout(t);
      }
    };
  }, [
    phraseIndex,
    phrases.length,
    interval,
    shouldReduceMotion,
    holdInitialPhrase,
    words.length
  ]);
  const visibleWords = shouldReduceMotion || holdInitialPhrase ? words : words.slice(0, wordCount);
  const restingAnimate = shouldReduceMotion ? { opacity: 1 } : { filter: "blur(0px)", opacity: 1, scale: 1, y: 0 };
  const exitAnimate = {
    filter: "blur(1.2px)",
    opacity: 0,
    transition: { duration: 0.32, ease: EXIT_EASE },
    y: 10
  };
  return <span
    aria-live="polite"
    className={cn("flex flex-col items-center", className)}
    style={{ gap: 12 }}
  >
      <AnimatePresence mode="popLayout">
        {visibleWords.map((word, i) => <motion.span
    animate={exiting && !shouldReduceMotion ? exitAnimate : restingAnimate}
    initial={shouldReduceMotion ? { opacity: 1 } : { filter: "blur(2.4px)", opacity: 0, scale: 0.992, y: -28 }}
    key={`${phraseIndex}-${i}`}
    layout={!shouldReduceMotion}
    style={{ display: "block" }}
    transition={shouldReduceMotion ? { duration: 0 } : {
      duration: i === 0 ? 0.36 : 0.5,
      ease: BUILD_EASE,
      layout: { duration: 0.5, ease: BUILD_EASE }
    }}
  >
            {word}
          </motion.span>)}
      </AnimatePresence>
    </span>;
}
export {
  ShortSlideDown as default
};
