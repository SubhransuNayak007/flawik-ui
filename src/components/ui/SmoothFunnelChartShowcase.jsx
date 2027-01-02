import React from "react";
"use client";
import {
  PatternPreset,
  useChartId
} from "./smooth/chart";
import { ChartDitherPattern } from "./smooth/chart-dither-pattern";
import { ShaderReveal } from "./smooth/chart-shader-reveal";
import FunnelChart from "./smooth/funnel-chart";
import { useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const STAGES = [
  { label: "Visits", value: 48200 },
  { label: "Signed up", value: 12640 },
  { label: "Activated", value: 7910 },
  { label: "Started trial", value: 4120 },
  { label: "Paid", value: 1850 }
];
const ORIENTATION_OPTIONS = [
  { label: "Horizontal", value: "horizontal" },
  { label: "Vertical", value: "vertical" }
];
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const FunnelChartDemo = () => {
  const [orientation, setOrientation] = useState(
    "horizontal"
  );
  const [status, setStatus] = useState("ready");
  const fx = useChartEffect();
  const id = useChartId("funnel-demo");
  const horizontal = orientation === "horizontal";
  let fill;
  if (fx.effect === "dither") {
    fill = `url(#${id}-dither)`;
  } else if (fx.effect === "pattern") {
    fill = `url(#${id}-pattern)`;
  }
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <FunnelChart
    aria-label="Signup funnel, last 30 days"
    data={STAGES}
    fill={fill}
    key={`${orientation}-${fx.key}`}
    onRetry={() => setStatus("ready")}
    orientation={orientation}
    status={status}
    summary="Of 48,200 visits, 26% signed up and 3.8% became paying customers."
  >
          {fx.effect === "dither" ? <ChartDitherPattern
    direction={horizontal ? "right" : "down"}
    from={1}
    height={504}
    id={`${id}-dither`}
    kind="linear"
    to={0.2}
    width={672}
  /> : null}
          {fx.effect === "pattern" ? <PatternPreset id={`${id}-pattern`} preset="diagonal-up" /> : null}
          {fx.effect === "shader" ? <ShaderReveal blend="normal" effect={fx.shader} /> : null}
        </FunnelChart>
      </div>
      <DemoOptionsPanel>
        <ChartEffectOptions state={fx} />
        <DemoOptionSelect
    label="Orientation"
    onValueChange={(value) => setOrientation(value)}
    options={ORIENTATION_OPTIONS}
    value={orientation}
  />
        <DemoOptionSelect
    label="State"
    onValueChange={(value) => setStatus(value)}
    options={STATUS_OPTIONS}
    value={status}
  />
      </DemoOptionsPanel>
    </div>;
};
var stdin_default = FunnelChartDemo;
export {
  FunnelChartDemo,
  stdin_default as default
};
