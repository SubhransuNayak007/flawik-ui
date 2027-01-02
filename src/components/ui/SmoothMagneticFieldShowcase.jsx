import React from "react";
"use client";
import MagneticField from "./smooth/magnetic-field";
import { Asterisk, Circle, Plus, Square } from "lucide-react";
import { useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
const modes = [
  { label: "Attract", value: "attract" },
  { label: "Repel", value: "repel" },
  { label: "Orbit", value: "orbit" }
];
const glyphs = [
  { Icon: Plus, id: "plus" },
  { Icon: Circle, id: "ring" },
  { Icon: Asterisk, id: "star" },
  { Icon: Square, id: "square" }
];
const fullCanvas = true;
function MagneticFieldDemo() {
  const [mode, setMode] = useState("attract");
  return <div className="relative w-full">
      <MagneticField
    className="flex h-[var(--demo-stage-height,100dvh)] in-[#poster-root]:h-80 min-h-64 items-center justify-center gap-3 sm:gap-6"
    mode={mode}
    radius={154}
    rotate
    strength={0.62}
  >
        {glyphs.map(({ id, Icon }) => <div
    aria-hidden="true"
    className="grid size-12 place-items-center rounded-2xl border border-border bg-card text-foreground shadow-sm sm:size-16"
    data-magnetic
    key={id}
  >
            <Icon className="size-5 stroke-[1.5] sm:size-6" />
          </div>)}
      </MagneticField>
      <DemoOptionsPanel>
        <DemoOptionSelect
    label="Force"
    onValueChange={(selectedValue) => setMode(
      modes.find(({ value }) => value === selectedValue)?.value ?? "attract"
    )}
    options={modes}
    value={mode}
  />
      </DemoOptionsPanel>
    </div>;
}
export {
  MagneticFieldDemo as default,
  fullCanvas
};
