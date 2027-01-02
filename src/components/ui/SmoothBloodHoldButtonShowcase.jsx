import React from "react";
"use client";
import BloodHoldButton from "./smooth/blood-hold-button";
import { useState } from "react";
import {
  DemoOptionButton,
  DemoOptionRange,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
const fullCanvas = true;
function BloodHoldButtonDemo() {
  const [deleted, setDeleted] = useState(false);
  const [seconds, setSeconds] = useState(1.2);
  return <>
      <div className="grid h-dvh in-[#poster-root]:h-[24rem] w-full place-items-center overflow-hidden">
        <BloodHoldButton
    disabled={deleted}
    holdSeconds={seconds}
    onConfirm={() => setDeleted(true)}
  >
          {deleted ? "Project deleted" : "Hold to delete"}
        </BloodHoldButton>
      </div>
      <DemoOptionsPanel>
        <DemoOptionRange
    label="Hold"
    max={3}
    min={0.4}
    onChange={(event) => setSeconds(event.target.valueAsNumber)}
    step={0.1}
    unit="s"
    value={seconds}
  />
        <DemoOptionButton onClick={() => setDeleted(false)}>
          Reset
        </DemoOptionButton>
      </DemoOptionsPanel>
    </>;
}
export {
  BloodHoldButtonDemo as default,
  fullCanvas
};
