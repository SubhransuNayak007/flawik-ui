import React from "react";
"use client";
import DrawingCursor from "./smooth/drawing-cursor";
import { useRef, useState } from "react";
import { DemoOptionButton, DemoOptionsPanel } from "./smooth-examples/demo-options";
const fullCanvas = true;
function DrawingCursorDemo() {
  const handleRef = useRef(null);
  const [persistent, setPersistent] = useState(false);
  return <div className="relative w-full">
      <DrawingCursor
    className="grid h-[var(--demo-stage-height,100dvh)] in-[#poster-root]:h-80 min-h-64 w-full place-items-center"
    clearOnLeave={false}
    decay={persistent ? 0 : 900}
    lineWidth={5}
    ref={handleRef}
    smoothing={0.6}
    taper
  >
        <span className="select-none font-light text-5xl text-muted-foreground tracking-tight sm:text-7xl">
          Ink study
        </span>
      </DrawingCursor>
      <DemoOptionsPanel>
        <DemoOptionButton
    aria-pressed={persistent}
    onClick={() => setPersistent((value) => !value)}
  >
          Keep strokes
        </DemoOptionButton>
        <DemoOptionButton onClick={() => handleRef.current?.clear()}>
          Clear
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  DrawingCursorDemo as default,
  fullCanvas
};
