import React from "react";
"use client";
import GridLoader, {
  PATTERNS
} from "./smooth/grid-loader";
import { useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
const patterns = Object.keys(PATTERNS).map((value) => ({
  label: value.replaceAll("-", " "),
  value
}));
const colorOptions = [
  { label: "Pink", value: "var(--color-brand)" },
  { label: "Ink", value: "var(--color-foreground)" },
  { label: "Amber", value: "var(--color-warning)" },
  { label: "Green", value: "var(--color-success)" }
];
const modes = [
  { label: "Stagger", value: "stagger" },
  { label: "Pulse", value: "pulse" },
  { label: "Sequence", value: "sequence" }
];
function GridLoaderDemo() {
  const [pattern, setPattern] = useState("sparkle");
  const [color, setColor] = useState(colorOptions[0].value);
  const [mode, setMode] = useState("stagger");
  const [rounded, setRounded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState("normal");
  const [sequence] = useState([
    "corners-only",
    "plus-hollow",
    "frame"
  ]);
  return <div className="relative grid w-full justify-items-center gap-8">
      <div className="flex flex-col items-center gap-6 py-6">
        <GridLoader
    blur={0}
    color={color}
    gap={5}
    label="Searching files"
    mode={mode}
    pattern={pattern}
    rounded={rounded}
    sequence={sequence}
    size={54}
    speed={speed}
    static={paused}
  />
        <span aria-hidden="true" className="text-muted-foreground text-xs">
          Searching files
        </span>
      </div>
      <DemoOptionsPanel>
        <DemoOptionSelect
    disabled={mode === "sequence"}
    label="Pattern"
    onValueChange={(selectedValue) => setPattern(selectedValue)}
    options={patterns}
    value={pattern}
  />
        <DemoOptionSelect
    label="Motion"
    onValueChange={(selectedValue) => setMode(selectedValue)}
    options={modes}
    value={mode}
  />
        <DemoOptionSelect
    label="Color"
    onValueChange={(selectedValue) => setColor(selectedValue)}
    options={colorOptions}
    value={color}
  />
        <DemoOptionSelect
    label="Speed"
    onValueChange={(selectedValue) => setSpeed(selectedValue)}
    options={[
      { label: "Normal", value: "normal" },
      { label: "Slow", value: "slow" },
      { label: "Fast", value: "fast" }
    ]}
    value={speed}
  />
        <DemoOptionButton
    aria-pressed={rounded}
    onClick={() => setRounded((value) => !value)}
  >
          Round pixels
        </DemoOptionButton>
        <DemoOptionButton onClick={() => setPaused((value) => !value)}>
          {paused ? "Play animation" : "Pause animation"}
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
}
export {
  GridLoaderDemo as default
};
