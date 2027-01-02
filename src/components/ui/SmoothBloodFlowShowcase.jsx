import React from "react";
"use client";
import BloodFlow from "./smooth/blood-flow";
import { useState } from "react";
import {
  DemoOptionButton,
  DemoOptionRange,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
import { BloodSource } from "./smooth-examples/shared/blood-source";
const fullCanvas = true;
function BloodFlowDemo() {
  const [amount, setAmount] = useState(1);
  const [pours, setPours] = useState(0);
  return <>
      <BloodFlow
    amount={amount}
    className="h-dvh in-[#poster-root]:h-[30rem] w-full"
    replay={pours}
  >
        <div className="grid size-full place-items-center p-6">
          <BloodSource data-blood-edge="" />
        </div>
      </BloodFlow>
      <DemoOptionsPanel>
        <DemoOptionRange
    label="Amount"
    max={2}
    min={0.3}
    onChange={(event) => setAmount(event.target.valueAsNumber)}
    step={0.1}
    value={amount}
  />
        <DemoOptionButton onClick={() => setPours((count) => count + 1)}>
          Pour again
        </DemoOptionButton>
      </DemoOptionsPanel>
    </>;
}
export {
  BloodFlowDemo as default,
  fullCanvas
};
