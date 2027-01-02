import React from "react";
"use client";
import PrismCursor from "./smooth/prism-cursor";
import { useState } from "react";
import {
  DemoOptionButton,
  DemoOptionRange,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
import { GALLERY_ART } from "./smooth-examples/shared/gallery-art";
const fullCanvas = true;
function PrismCursorDemo() {
  const [amount, setAmount] = useState(0.23);
  const [paused, setPaused] = useState(false);
  return <div className="relative w-full">
      <PrismCursor
    radius={amount}
    className="in-[#poster-root]:mx-auto in-[#poster-root]:aspect-[4/3] h-dvh in-[#poster-root]:h-auto w-full in-[#poster-root]:max-w-2xl"
    {...GALLERY_ART.roseSlot}
    paused={paused}
  />
      <DemoOptionsPanel>
        <DemoOptionRange
    label="Radius"
    min={0.09}
    max={0.45}
    step={0.01}
    value={amount}
    onChange={(event) => setAmount(event.currentTarget.valueAsNumber)}
  />

        <DemoOptionButton onClick={() => setPaused(!paused)}>
          {paused ? "Resume" : "Pause"}
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  PrismCursorDemo as default,
  fullCanvas
};
