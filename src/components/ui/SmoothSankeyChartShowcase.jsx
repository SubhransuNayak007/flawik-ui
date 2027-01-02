import React from "react";
"use client";
import {
  PatternPreset,
  useChartId
} from "./smooth/chart";
import { ChartDitherPattern } from "./smooth/chart-dither-pattern";
import { ShaderReveal } from "./smooth/chart-shader-reveal";
import SankeyChart, {
  SankeyLink,
  SankeyNode,
  SankeyTooltip
} from "./smooth/sankey-chart";
import { useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const TRAFFIC = {
  links: [
    { source: "Organic search", target: "Homepage", value: 4200 },
    { source: "Organic search", target: "Docs", value: 3100 },
    { source: "Organic search", target: "Pricing", value: 900 },
    { source: "Paid ads", target: "Homepage", value: 1800 },
    { source: "Paid ads", target: "Pricing", value: 1400 },
    { source: "Newsletter", target: "Docs", value: 1200 },
    { source: "Newsletter", target: "Pricing", value: 600 },
    { source: "Referral", target: "Homepage", value: 900 },
    { source: "Referral", target: "Docs", value: 500 },
    { source: "Homepage", target: "Signed up", value: 2300 },
    { source: "Homepage", target: "Left", value: 4600 },
    { source: "Docs", target: "Signed up", value: 1900 },
    { source: "Docs", target: "Left", value: 2900 },
    { source: "Pricing", target: "Signed up", value: 1500 },
    { source: "Pricing", target: "Left", value: 1400 }
  ],
  nodes: [
    { category: "source", name: "Organic search" },
    { category: "source", name: "Paid ads" },
    { category: "source", name: "Newsletter" },
    { category: "source", name: "Referral" },
    { category: "page", name: "Homepage" },
    { category: "page", name: "Docs" },
    { category: "page", name: "Pricing" },
    { color: "positive", name: "Signed up" },
    { color: "comparison", name: "Left" }
  ]
};
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const SankeyChartDemo = () => {
  const [status, setStatus] = useState("ready");
  const fx = useChartEffect();
  const id = useChartId("sankey-demo");
  let linkPaint;
  if (fx.effect === "dither") {
    linkPaint = `url(#${id}-dither)`;
  } else if (fx.effect === "pattern") {
    linkPaint = `url(#${id}-pattern)`;
  }
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <SankeyChart
    aria-label="Visitors from source to landing page to outcome, last 30 days"
    data={TRAFFIC}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    status={status}
    summary="Organic search brings most visitors. Pricing converts best: half of its visitors sign up."
  >
          {fx.effect === "dither" ? <ChartDitherPattern
    cell={2}
    color="chart-2"
    direction="right"
    from={1}
    id={`${id}-dither`}
    kind="linear"
    to={0.25}
    width={672}
  /> : null}
          {fx.effect === "pattern" ? <PatternPreset
    color="chart-2"
    id={`${id}-pattern`}
    preset="diagonal-up"
  /> : null}
          <SankeyLink
    stroke={linkPaint}
    strokeOpacity={linkPaint ? 0.85 : void 0}
  />
          <SankeyNode />
          <SankeyTooltip />
          {fx.effect === "shader" ? <ShaderReveal blend="normal" effect={fx.shader} /> : null}
        </SankeyChart>
      </div>
      <DemoOptionsPanel>
        <ChartEffectOptions state={fx} />
        <DemoOptionSelect
    label="State"
    onValueChange={(value) => setStatus(value)}
    options={STATUS_OPTIONS}
    value={status}
  />
      </DemoOptionsPanel>
    </div>;
};
var stdin_default = SankeyChartDemo;
export {
  SankeyChartDemo,
  stdin_default as default
};
