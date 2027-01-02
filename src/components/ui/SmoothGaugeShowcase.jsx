import React from "react";
"use client";
import {
  PatternPreset,
  useChartId
} from "./smooth/chart";
import { ShaderReveal } from "./smooth/chart-shader-reveal";
import Gauge from "./smooth/gauge";
import { useState } from "react";
import {
  DemoOptionRange,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const LOAD_ZONES = [
  { color: "positive", from: 0, to: 60 },
  { color: "chart-3", from: 60, to: 85 },
  { color: "negative", from: 85, to: 100 }
];
const GAUGE_MARKS = '[data-mark="notch"][data-lit="true"], [data-mark="solid-fill"], [data-mark="needle"], [data-mark="zone"]';
const STYLE_OPTIONS = [
  { label: "Notches", value: "notches" },
  { label: "Solid with zones", value: "zones" },
  { label: "Needle and ruler", value: "needle" }
];
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const GaugeDemo = () => {
  const [value, setValue] = useState(72);
  const [style, setStyle] = useState("notches");
  const [status, setStatus] = useState("ready");
  const fx = useChartEffect();
  const id = useChartId("gauge-demo");
  const fill = fx.effect === "pattern" ? `url(#${id}-pattern)` : void 0;
  const dither = fx.effect === "dither";
  const effects = <>
      {fx.effect === "pattern" ? <PatternPreset id={`${id}-pattern`} preset="diagonal-up-dense" /> : null}
      {fx.effect === "shader" ? <ShaderReveal blend="normal" effect={fx.shader} marks={GAUGE_MARKS} /> : null}
    </>;
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full grid-cols-1 place-items-center px-4 py-10">
      <div className="w-full min-w-0 max-w-xs">
        {style === "notches" ? <Gauge
    aria-label="Cluster load"
    centerValue={value}
    defaultLabel="Cluster load"
    dither={dither}
    fill={fill}
    inactiveFillOpacity={0.4}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    status={status}
    suffix="%"
    value={value}
  >
            {effects}
          </Gauge> : null}
        {style === "zones" ? <Gauge
    arcStyle="solid"
    aria-label="Cluster load"
    centerValue={value}
    defaultLabel="Cluster load"
    dither={dither}
    fill={fill}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    status={status}
    suffix="%"
    value={value}
    zoneDisplay="both"
    zones={LOAD_ZONES}
  >
            {effects}
          </Gauge> : null}
        {style === "needle" ? <Gauge
    arcStyle="solid"
    aria-label="Cluster load"
    dither={dither}
    fill={fill}
    key={fx.key}
    needle={{ length: 0.3, tip: "edge", variant: "triangle", width: 8 }}
    onRetry={() => setStatus("ready")}
    ruler={{
      labels: "ends",
      majorEvery: 5,
      position: "outside",
      ticks: 20
    }}
    status={status}
    value={value}
    zones={LOAD_ZONES}
  >
            {effects}
          </Gauge> : null}
      </div>
      <DemoOptionsPanel>
        <ChartEffectOptions state={fx} />
        <DemoOptionRange
    label="Value"
    max={100}
    min={0}
    onChange={(event) => setValue(Number(event.target.value))}
    unit="%"
    value={value}
  />
        <DemoOptionSelect
    label="Style"
    onValueChange={(next) => setStyle(next)}
    options={STYLE_OPTIONS}
    value={style}
  />
        <DemoOptionSelect
    label="State"
    onValueChange={(next) => setStatus(next)}
    options={STATUS_OPTIONS}
    value={status}
  />
      </DemoOptionsPanel>
    </div>;
};
var stdin_default = GaugeDemo;
export {
  GaugeDemo,
  stdin_default as default
};
