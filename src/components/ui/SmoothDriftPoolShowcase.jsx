import React from "react";
"use client";
import DriftPool from "./smooth/drift-pool";
import { useState } from "react";
import { DemoOptionButton, DemoOptionsPanel } from "./smooth-examples/demo-options";
const fullCanvas = true;
function DriftPoolDemo() {
  const [paused, set] = useState(false), [shake, toss] = useState(0), [count, amount] = useState(27);
  return <div className="relative w-full">
      <DriftPool
    className="in-[#poster-root]:mx-auto in-[#poster-root]:aspect-[4/3] h-dvh in-[#poster-root]:h-auto w-full in-[#poster-root]:max-w-2xl"
    paused={paused}
    count={count}
    shake={shake}
  />
      <DemoOptionsPanel>
        <DemoOptionButton onClick={() => set(!paused)}>
          {paused ? "Resume" : "Pause"}
        </DemoOptionButton>
        <DemoOptionButton onClick={() => amount((n) => Math.min(50, n + 1))}>
          Add shape
        </DemoOptionButton>
        <DemoOptionButton
    onClick={() => {
      set(false);
      toss((n) => n + 1);
    }}
  >
          Shake
        </DemoOptionButton>
        <DemoOptionButton onClick={() => amount(0)}>Clear</DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  DriftPoolDemo as default,
  fullCanvas
};
