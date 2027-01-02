import React from "react";
"use client";
import LiquidCluster from "./smooth/liquid-cluster";
import { useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
const modes = ["fan", "row"];
function LiquidClusterDemo() {
  const [mode, setMode] = useState("fan");
  const [on, setOn] = useState(false);
  const toggle = () => setOn((value) => !value);
  return <div className="flex flex-col items-center justify-center gap-4">
      <button
    aria-label="Spread droplets"
    aria-pressed={!on}
    type="button"
    onClick={toggle}
    className="focus-ring rounded-xl outline-none"
  >
        <LiquidCluster expanded={!on} layout={mode} />
      </button>
      <DemoOptionsPanel>
        <DemoOptionSelect
    label="Layout"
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
  LiquidClusterDemo as default
};
