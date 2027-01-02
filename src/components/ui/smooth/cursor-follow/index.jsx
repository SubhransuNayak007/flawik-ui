import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState
} from "react";
import { DURATION, EASE_OUT, SPRING_SNAPPY } from "../../smooth-lib/animation";
function CursorFollow({
  children,
  className
}) {
  const reduce = useReducedMotion();
  const fine = useRef(null);
  const currentLabel = useRef(null);
  const [label, setLabel] = useState(null);
  const x = useSpring(0, SPRING_SNAPPY);
  const y = useSpring(0, SPRING_SNAPPY);
  const updateLabel = (next) => {
    if (currentLabel.current !== next) {
      currentLabel.current = next;
      setLabel(next);
    }
  };
  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    fine.current = media;
    const reset = () => {
      currentLabel.current = null;
      setLabel(null);
    };
    if (reduce) {
      reset();
    }
    media.addEventListener("change", reset);
    return () => media.removeEventListener("change", reset);
  }, [reduce]);
  const handlePointer = (event) => {
    if (reduce || event.pointerType !== "mouse" || !fine.current?.matches) {
      return;
    }
    const root = event.currentTarget;
    const area = root.getBoundingClientRect();
    const px = event.clientX - area.left - root.clientLeft + root.scrollLeft;
    const py = event.clientY - area.top - root.clientTop + root.scrollTop;
    if (currentLabel.current === null) {
      x.jump(px);
      y.jump(py);
    } else {
      x.set(px);
      y.set(py);
    }
    const tagged = event.target instanceof Element ? event.target.closest("[data-cursor-text]") : null;
    updateLabel(
      tagged && root.contains(tagged) ? tagged.getAttribute("data-cursor-text") ?? "" : ""
    );
  };
  const clear = () => updateLabel(null);
  const active = !reduce && label !== null;
  return <div
    className={cn(
      "relative min-h-64 w-full",
      active && "cursor-none",
      className
    )}
    onPointerCancel={clear}
    onPointerEnter={handlePointer}
    onPointerLeave={clear}
    onPointerMove={handlePointer}
  >
      {children}
      {active ? <motion.div
    aria-hidden="true"
    className="pointer-events-none absolute top-0 left-0 z-10"
    style={{ x, y }}
  >
          <div className="-translate-x-1/2 -translate-y-1/2">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
    animate={{ opacity: 1, scale: 1 }}
    className={label ? "overlay-surface block w-max max-w-48 truncate rounded-full bg-popover px-3 py-2 font-medium text-popover-foreground text-xs" : "block size-3 rounded-full bg-brand"}
    exit={{ opacity: 0, scale: 0.95 }}
    initial={{ opacity: 0, scale: 0.95 }}
    key={label}
    transition={{ duration: DURATION.fast, ease: EASE_OUT }}
  >
                {label}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div> : null}
    </div>;
}
export {
  CursorFollow as default
};
