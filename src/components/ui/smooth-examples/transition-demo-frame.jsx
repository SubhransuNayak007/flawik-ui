import React from "react";
"use client";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { DemoOptionButton, DemoOptionsPanel } from "./demo-options";
import { GALLERY_ART } from "./shared/gallery-art";
const AUTOPLAY_DELAY_MS = 680;
function TransitionDemoFrame({
  artwork,
  renderTransition,
  toolbar
}) {
  const root = useRef(null);
  const inView = useInView(root, { amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const [frame, setFrame] = useState(0);
  const photo = GALLERY_ART[artwork[frame % 2] ?? artwork[0]];
  useEffect(() => {
    if (!inView || reduceMotion || frame !== 0) {
      return;
    }
    const timer = window.setTimeout(() => setFrame(1), AUTOPLAY_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [frame, inView, reduceMotion]);
  return <div className="w-full max-w-lg" ref={root}>
      {renderTransition({
    children: <div className="relative aspect-[16/10] w-full">
            <img
      alt={photo.alt}
      className="object-cover absolute inset-0 h-full w-full"
      loading="eager"
      src={photo.src}
    />
          </div>,
    className: "w-full overflow-hidden rounded-xl bg-muted",
    transitionKey: photo.src
  })}
      <DemoOptionsPanel>
        {toolbar}
        <DemoOptionButton onClick={() => setFrame((value) => value + 1)}>
          Next image
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  TransitionDemoFrame
};
