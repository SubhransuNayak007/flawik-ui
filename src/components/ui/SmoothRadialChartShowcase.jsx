import React from "react";
"use client";
import {
  PatternPreset,
  paletteColor,
  useChartId
} from "./smooth/chart";
import { ShaderReveal } from "./smooth/chart-shader-reveal";
import RadialChart, {
  RadialAxis,
  RadialBar,
  RadialCenter,
  RadialDotBar,
  RadialLegend,
  RadialLine,
  RadialScrubber
} from "./smooth/radial-chart";
import { useMemo, useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const NOW_HOUR = 14;
const wave = (hour) => Math.max(0, Math.sin((hour / 24 * 2 - 0.35) * Math.PI));
const TICKETS = Array.from({ length: 24 }, (_, hour) => {
  const past = hour <= NOW_HOUR;
  const base = 4 + Math.round(wave(hour) * 38);
  return {
    escalated: past ? Math.round(base * 0.18) : null,
    resolved: past ? base : null,
    time: `${String(hour).padStart(2, "0")}:00`,
    yesterday: Math.round(base * 1.08 + 3)
  };
});
const SERIES = [
  { dataKey: "resolved", label: "Resolved", rampFrom: 0.45 },
  { dataKey: "escalated", emphasize: true, label: "Escalated" }
];
const LAYER_OPTIONS = [
  { label: "Dots", value: "dots" },
  { label: "Bars", value: "bars" },
  { label: "Line", value: "line" }
];
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const RadialChartDemo = () => {
  const [layer, setLayer] = useState("dots");
  const [status, setStatus] = useState("ready");
  const lineMax = useMemo(
    () => Math.max(...TICKETS.map((row) => row.yesterday)),
    []
  );
  const fx = useChartEffect();
  const id = useChartId("radial-demo");
  const roles = SERIES.map((_, index) => paletteColor(index));
  const dither = fx.effect === "dither";
  const seriesFill = fx.effect === "pattern" ? Object.fromEntries(
    SERIES.map((s, index) => [s.dataKey, `url(#${id}-pattern-${index})`])
  ) : void 0;
  return <div className="relative grid min-h-[var(--demo-stage-height,28rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <RadialChart
    aria-label="Support tickets by hour today"
    data={TICKETS}
    key={fx.key}
    maxWidth={420}
    onRetry={() => setStatus("ready")}
    series={SERIES}
    status={status}
    summary="Resolved tickets peak around midday; escalations stay below a fifth of them."
  >
          <RadialAxis />
          {fx.effect === "pattern" ? roles.map((role, index) => <PatternPreset
    color={role}
    id={`${id}-pattern-${index}`}
    key={role}
    preset={index === 0 ? "diagonal-up-dense" : "checkerboard-xs"}
  />) : null}
          {layer === "dots" ? <RadialDotBar
    dither={dither}
    fill={seriesFill}
    ghostDataKey="yesterday"
  /> : null}
          {layer === "bars" ? <RadialBar
    cornerRadius={2}
    dither={dither}
    fill={seriesFill}
    ghostDataKey="yesterday"
  /> : null}
          {layer === "line" ? <>
              <RadialLine
    dash
    dataKey="yesterday"
    maxValue={lineMax}
    stroke="comparison"
    strokeWidth={1.5}
  />
              <RadialLine
    dataKey="resolved"
    dither={dither}
    fill={seriesFill?.resolved}
    maxValue={lineMax}
    strokeWidth={2.25}
  />
            </> : null}
          <RadialScrubber variant={layer === "line" ? "gradient" : "solid"} />
          <RadialCenter />
          <RadialLegend />
          {fx.effect === "shader" ? <ShaderReveal blend="normal" effect={fx.shader} /> : null}
        </RadialChart>
      </div>
      <DemoOptionsPanel>
        <ChartEffectOptions state={fx} />
        <DemoOptionSelect
    label="Layer"
    onValueChange={(value) => setLayer(value)}
    options={LAYER_OPTIONS}
    value={layer}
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
var stdin_default = RadialChartDemo;
export {
  RadialChartDemo,
  stdin_default as default
};
