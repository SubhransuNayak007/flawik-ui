import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  motion,
  useScroll,
  useTransform
} from "framer-motion";
import { useRef } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const KEY_PREFIX_LENGTH = 3;
function ScrollRevealParagraph({
  paragraph,
  className = ""
}) {
  const container = useRef(null);
  const reduced = useHydrationSafeReducedMotion();
  return <p className={cn("text-lg leading-relaxed", className)} ref={container}>
      <span className={reduced ? void 0 : "sr-only"}>{paragraph}</span>
      {reduced ? null : <ScrollWords paragraph={paragraph} target={container} />}
    </p>;
}
const ScrollWords = ({
  paragraph,
  target
}) => {
  const { scrollYProgress } = useScroll({
    offset: ["start 0.9", "start 0.25"],
    target
  });
  const wordEntries = paragraph.split(" ").map((word, pos, all) => {
    const start = pos / all.length;
    const end = start + 1 / all.length;
    return {
      id: `word-${pos}-${word.slice(0, KEY_PREFIX_LENGTH)}`,
      range: [start, end],
      word
    };
  });
  return <span aria-hidden="true">
      {wordEntries.map(({ id, range, word }) => <Word key={id} progress={scrollYProgress} range={range}>
          {word}
        </Word>)}
    </span>;
};
const Word = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return <span className="relative mr-2 inline-block">
      <span className="text-foreground/10">{children}</span>
      <motion.span
    className="absolute inset-0 text-foreground"
    style={{ opacity }}
  >
        {children}
      </motion.span>
    </span>;
};
export {
  ScrollRevealParagraph as default
};
