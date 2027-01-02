import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import { useEffect, useRef } from "react";
import { useHoverCapable } from "../../smooth-hooks/use-hover-capable";
const SCROLL_SPRING_CONFIG = {
  damping: 30,
  mass: 0.5,
  stiffness: 200
};
const POINTER_SPRING_CONFIG = {
  damping: 20,
  mass: 0.3,
  stiffness: 150
};
const POINTER_PARALLAX_MAX_PX = 20;
const DEFAULT_RANGE_PX = 80;
const DEFAULT_OFFSET = ["start 0.95", "end 0.6"];
const CENTER_RATIO = 0.5;
const ParallaxLayerItem = ({
  layer,
  progress,
  pointerX,
  pointerY,
  direction,
  range
}) => {
  const { depth, blur, opacity } = layer;
  const amount = range * (Number.isFinite(depth) ? Math.min(1, Math.max(0, depth)) : 0);
  const scrollX = useTransform(progress, [0, 1], [-amount, amount]);
  const scrollY = useTransform(progress, [0, 1], [-amount, amount]);
  const pointerDepth = Number.isFinite(depth) ? Math.min(1, Math.max(0, depth)) : 0;
  const pointerOffsetX = useTransform(
    pointerX,
    (latest) => latest * pointerDepth
  );
  const pointerOffsetY = useTransform(
    pointerY,
    (latest) => latest * pointerDepth
  );
  const x = useTransform([scrollX, pointerOffsetX], (latest) => {
    const [scrollValue, pointerValue] = latest;
    return direction === "vertical" ? 0 : scrollValue + pointerValue;
  });
  const y = useTransform([scrollY, pointerOffsetY], (latest) => {
    const [scrollValue, pointerValue] = latest;
    return direction === "horizontal" ? 0 : scrollValue + pointerValue;
  });
  return <motion.div
    className="motion-reduce:transform-none! absolute inset-0"
    data-parallax-layer={layer.id}
    style={{
      filter: blur ? `blur(${blur}px)` : void 0,
      opacity: opacity ?? 1,
      x,
      y
    }}
  >
      {layer.content}
    </motion.div>;
};
function ParallaxLayers({
  layers,
  direction = "vertical",
  range = DEFAULT_RANGE_PX,
  pointerParallax = false,
  container,
  className,
  offset = DEFAULT_OFFSET,
  track
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isHoverCapable = useHoverCapable(pointerParallax);
  const { scrollYProgress } = useScroll({
    container,
    offset,
    target: track ?? ref
  });
  const springProgress = useSpring(scrollYProgress, SCROLL_SPRING_CONFIG);
  const pointerXRaw = useMotionValue(0);
  const pointerYRaw = useMotionValue(0);
  const pointerX = useSpring(pointerXRaw, POINTER_SPRING_CONFIG);
  const pointerY = useSpring(pointerYRaw, POINTER_SPRING_CONFIG);
  useEffect(() => {
    const node = ref.current;
    const isPointerActive = pointerParallax && isHoverCapable && !shouldReduceMotion;
    if (!(node && isPointerActive)) {
      return;
    }
    const handlePointerMove = (event) => {
      const rect = node.getBoundingClientRect();
      const relativeX = (event.clientX - rect.left) / rect.width - CENTER_RATIO;
      const relativeY = (event.clientY - rect.top) / rect.height - CENTER_RATIO;
      pointerXRaw.set(relativeX * POINTER_PARALLAX_MAX_PX);
      pointerYRaw.set(relativeY * POINTER_PARALLAX_MAX_PX);
    };
    const handlePointerLeave = () => {
      pointerXRaw.set(0);
      pointerYRaw.set(0);
    };
    node.addEventListener("pointermove", handlePointerMove);
    node.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      handlePointerLeave();
      node.removeEventListener("pointermove", handlePointerMove);
      node.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [
    pointerParallax,
    isHoverCapable,
    shouldReduceMotion,
    pointerXRaw,
    pointerYRaw
  ]);
  return <div className={cn("relative", className)} ref={ref}>
      {layers.map((layer) => <ParallaxLayerItem
    direction={direction}
    key={layer.id}
    layer={layer}
    pointerX={pointerX}
    pointerY={pointerY}
    progress={springProgress}
    range={range}
  />)}
    </div>;
}
export {
  ParallaxLayers as default
};
