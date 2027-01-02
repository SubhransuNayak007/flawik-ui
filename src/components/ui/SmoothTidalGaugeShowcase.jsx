import React from "react";
"use client";
import TidalGauge from "./smooth/tidal-gauge";
import { useState } from "react";
import { DemoOptionRange, DemoOptionsPanel } from "./smooth-examples/demo-options";
function TidalGaugeDemo() {
  const [value, setValue] = useState(61);
  return <div className="flex flex-col items-center justify-center gap-4">
      <TidalGauge value={value} label="Water level" />
      <DemoOptionsPanel>
        <DemoOptionRange
    label="Level"
    min={0}
    max={100}
    value={value}
    onChange={(event) => setValue(event.currentTarget.valueAsNumber)}
  />
      </DemoOptionsPanel>
    </div>;
}
export {
  TidalGaugeDemo as default
};
