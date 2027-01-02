import React from "react";
"use client";
import MotionSwitch, {
  switchPresets
} from "./smooth/motion-switch";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
const modes = Object.keys(switchPresets);
function MotionSwitchDemo() {
  const [mode, setMode] = useState("drum");
  const [on, setOn] = useState(false);
  const [back, setBack] = useState(false);
  const toggle = (previous) => {
    setBack(previous);
    setOn((value) => !value);
  };
  return <div className="flex flex-col items-center justify-center gap-4">
      <div className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-sm">
        <button
    type="button"
    aria-label="Previous track"
    onClick={() => toggle(true)}
    className="focus-ring grid size-10 place-items-center rounded-full bg-primary text-primary-foreground outline-none"
  >
          <ChevronLeft aria-hidden="true" />
        </button>
        <MotionSwitch
    scene={Number(on)}
    preset={mode}
    reverse={back}
    className="w-32 overflow-hidden text-center font-medium"
    aria-live="polite"
  >
          {on ? "Soft Focus" : "Night Drive"}
        </MotionSwitch>
        <button
    type="button"
    aria-label="Next track"
    onClick={() => toggle(false)}
    className="focus-ring grid size-10 place-items-center rounded-full bg-primary text-primary-foreground outline-none"
  >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <DemoOptionsPanel>
        <DemoOptionSelect
    label="Preset"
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
  MotionSwitchDemo as default
};
