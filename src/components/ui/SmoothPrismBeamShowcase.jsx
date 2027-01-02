import React from "react";
"use client";
import PrismBeam from "./smooth/prism-beam";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
const modes = ["forward", "reverse"];
function PrismBeamDemo() {
  const [mode, setMode] = useState("forward");
  const [on, setOn] = useState(false);
  const toggle = () => setOn((value) => !value);
  return <div className="flex flex-col items-center justify-center gap-4">
      <PrismBeam
    active={!on}
    reverse={mode === "reverse"}
    className="rounded-full bg-card p-0.5"
  >
        <button
    type="button"
    className="focus-ring flex h-12 items-center gap-2 rounded-full px-6 font-medium outline-none"
    onClick={toggle}
  >
          <Sparkles aria-hidden="true" size={18} />
          {on ? "Connected" : "Connect"}
        </button>
      </PrismBeam>
      <DemoOptionsPanel>
        <DemoOptionSelect
    label="Direction"
    options={modes.map((value) => ({ label: value, value }))}
    value={mode}
    onValueChange={(selectedValue) => {
      const next = modes.find((value) => value === selectedValue);
      if (next) {
        setMode(next);
      }
    }}
  />
      </DemoOptionsPanel>
    </div>;
}
export {
  PrismBeamDemo as default
};
