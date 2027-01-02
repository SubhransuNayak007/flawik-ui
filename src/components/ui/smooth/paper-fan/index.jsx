import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { DURATION_INSTANT, SPRING_DEFAULT } from "../../smooth-lib/animation";
function PaperFan({
  images,
  spread = 100,
  label,
  className,
  ...props
}) {
  const reduced = useReducedMotion();
  const prints = images.slice(0, 7);
  const angle = Number.isFinite(spread) ? Math.min(140, Math.max(0, spread)) : 0;
  const seen = /* @__PURE__ */ new Map();
  return <span
    {...props}
    className={cn(
      "relative inline-grid aspect-[4/3] w-64 max-w-full place-items-center",
      className
    )}
    role="img"
    aria-label={label}
    aria-hidden={label ? void 0 : true}
  >
      {prints.map((src, i) => {
    const id = seen.get(src) ?? 0;
    seen.set(src, id + 1);
    const ratio = prints.length === 1 ? 0 : i / (prints.length - 1) - 0.5;
    return <motion.span
      key={`${src}-${id}`}
      initial={false}
      animate={{ rotate: ratio * angle }}
      transition={reduced ? DURATION_INSTANT : { ...SPRING_DEFAULT, delay: Math.abs(ratio) * 0.14 }}
      className="absolute top-[6%] aspect-[3/4] w-[35%] origin-[50%_95%] rounded-lg bg-card p-1.5 pb-4 shadow-lg ring-1 ring-foreground/10"
    >
            <svg
      viewBox="0 0 90 114"
      aria-hidden="true"
      className="size-full rounded-sm"
      preserveAspectRatio="none"
    >
              <image
      href={src}
      width="90"
      height="114"
      preserveAspectRatio="xMidYMid slice"
    />
            </svg>
          </motion.span>;
  })}
      <span className="absolute top-[63%] size-2 rounded-full bg-smooth-500 ring-2 ring-card" />
    </span>;
}
export {
  PaperFan as default
};
