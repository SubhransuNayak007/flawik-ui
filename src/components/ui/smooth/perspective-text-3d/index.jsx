import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useHydrationSafeReducedMotion } from "../../smooth-lib/hydration-motion";
const DEFAULT_PERSPECTIVE = 800;
const DEFAULT_DEPTH = 40;
const DEFAULT_ROTATE_X = 8;
const DEFAULT_ROTATE_Y = 10;
const POINTER_RANGE_MULTIPLIER = 2;
const SPRING_TRANSITION = {
  bounce: 0.1,
  duration: 0.25,
  type: "spring"
};
const WHITESPACE_SPLIT_REGEX = /\s+/;
const splitContent = (content, split) => {
  if (split === "words") {
    return content.split(WHITESPACE_SPLIT_REGEX).filter((segment) => segment.length > 0);
  }
  const lines = content.split("\n").filter((line) => line.length > 0);
  return lines.length > 0 ? lines : [content];
};
const ScrollPlane = ({
  children,
  container,
  rotateX,
  rotateY,
  target
}) => {
  const { scrollYProgress } = useScroll({ container, target });
  const pitch = useTransform(scrollYProgress, [0, 1], [rotateX, -rotateX]);
  const yaw = useTransform(scrollYProgress, [0, 1], [-rotateY, rotateY]);
  const smoothPitch = useSpring(pitch, SPRING_TRANSITION);
  const smoothYaw = useSpring(yaw, SPRING_TRANSITION);
  return <motion.div
    style={{
      rotateX: smoothPitch,
      rotateY: smoothYaw,
      transformStyle: "preserve-3d"
    }}
  >
      {children}
    </motion.div>;
};
function PerspectiveText3D({
  children,
  className,
  container,
  depth = DEFAULT_DEPTH,
  driver = "static",
  perspective = DEFAULT_PERSPECTIVE,
  rotateX = DEFAULT_ROTATE_X,
  rotateY = DEFAULT_ROTATE_Y,
  split = "words",
  text
}) {
  const content = text ?? children ?? "";
  const wrapperRef = useRef(null);
  const shouldReduceMotion = useHydrationSafeReducedMotion();
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || driver !== "pointer" || shouldReduceMotion) {
      return;
    }
    const handlePointerMove = (event) => {
      const rect = wrapper.getBoundingClientRect();
      const relativeX = (event.clientX - rect.left) / rect.width - 0.5;
      const relativeY = (event.clientY - rect.top) / rect.height - 0.5;
      setPointerTilt({
        x: -relativeY * rotateX * POINTER_RANGE_MULTIPLIER,
        y: relativeX * rotateY * POINTER_RANGE_MULTIPLIER
      });
    };
    const handlePointerLeave = () => setPointerTilt({ x: 0, y: 0 });
    wrapper.addEventListener("pointermove", handlePointerMove);
    wrapper.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      wrapper.removeEventListener("pointermove", handlePointerMove);
      wrapper.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [driver, rotateX, rotateY, shouldReduceMotion]);
  const segments = splitContent(content, split);
  const midIndex = (segments.length - 1) / 2;
  const layers = segments.map((segment, index) => <div
    aria-hidden="true"
    key={index}
    style={{
      display: split === "lines" ? "block" : "inline-block",
      transform: `translateZ(${(index - midIndex) * depth}px)`
    }}
  >
      {segment}
      {split === "words" && index < segments.length - 1 ? "\xA0" : null}
    </div>);
  return <div
    className={cn("inline-block", className)}
    ref={wrapperRef}
    style={{ perspective: shouldReduceMotion ? void 0 : perspective }}
  >
      <span className={shouldReduceMotion ? "whitespace-pre-line" : "sr-only"}>
        {content}
      </span>
      {!shouldReduceMotion && driver === "scroll" && <ScrollPlane
    container={container}
    rotateX={rotateX}
    rotateY={rotateY}
    target={wrapperRef}
  >
          {layers}
        </ScrollPlane>}
      {!shouldReduceMotion && driver !== "scroll" && <motion.div
    animate={driver === "pointer" ? { rotateX: pointerTilt.x, rotateY: pointerTilt.y } : { rotateX, rotateY }}
    initial={{ rotateX: 0, rotateY: 0 }}
    style={{ transformStyle: "preserve-3d" }}
    transition={SPRING_TRANSITION}
  >
          {layers}
        </motion.div>}
    </div>;
}
export {
  PerspectiveText3D as default
};
