import React from "react";
"use client";
import AreaChart, { Area } from "./smooth/area-chart";
import {
  ChartGrid,
  ChartTooltip,
  ChartXAxis,
  ChartYAxis
} from "./smooth/chart";
import ChartShaderReveal, {
  SHADER_REVEAL_EFFECTS
} from "./smooth/chart-shader-reveal";
import { useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
const WEEKS = 20;
const EFFECT_OPTIONS = SHADER_REVEAL_EFFECTS.map((effect) => ({
  label: effect.charAt(0).toUpperCase() + effect.slice(1),
  value: effect
}));
const BLEND_OPTIONS = [
  { label: "Normal", value: "normal" },
  { label: "Add light", value: "plus-lighter" },
  { label: "Screen", value: "screen" }
];
const MODE_OPTIONS = [
  { label: "Auto", value: "auto" },
  { label: "Overlay", value: "overlay" },
  { label: "Capture", value: "capture" }
];
const rows = Array.from({ length: WEEKS }, (_, week) => ({
  date: new Date(2026, 6, 6 + week * 7),
  downloads: Math.round(
    2400 + 21e3 * (1 - Math.exp(-week / 5)) + Math.sin(week * 1.1) * 900
  )
}));
const ChartShaderRevealDemo = () => {
  const [effect, setEffect] = useState("aurora");
  const [blend, setBlend] = useState("normal");
  const [mode, setMode] = useState("auto");
  const [replay, setReplay] = useState(0);
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <AreaChart
    aria-label="Weekly downloads since launch"
    aspectRatio="16 / 9"
    data={rows}
    key={`${effect}-${mode}-${replay}`}
    summary="Downloads climb fast in the first five weeks after launch, then keep growing slowly to about 23,000 a week."
    valueFormat={{ maximumFractionDigits: 0 }}
  >
          <ChartGrid />
          <Area dataKey="downloads" fadeBottom={70} name="Downloads" />
          <ChartShaderReveal blend={blend} effect={effect} mode={mode} />
          <ChartXAxis />
          <ChartYAxis />
          <ChartTooltip />
        </AreaChart>
      </div>
      <DemoOptionsPanel>
        <DemoOptionSelect
    label="Effect"
    onValueChange={(value) => setEffect(value)}
    options={EFFECT_OPTIONS}
    value={effect}
  />
        <DemoOptionSelect
    label="Blend"
    onValueChange={(value) => setBlend(value)}
    options={BLEND_OPTIONS}
    value={blend}
  />
        <DemoOptionSelect
    label="Mode"
    onValueChange={(value) => setMode(value)}
    options={MODE_OPTIONS}
    value={mode}
  />
        <DemoOptionButton onClick={() => setReplay((value) => value + 1)}>
          Replay reveal
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
};
var stdin_default = ChartShaderRevealDemo;
export {
  ChartShaderRevealDemo,
  stdin_default as default
};
