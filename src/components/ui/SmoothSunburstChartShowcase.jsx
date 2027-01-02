import React from "react";
"use client";
import {
  PatternPreset,
  paletteColor,
  useChartId
} from "./smooth/chart";
import { ShaderReveal } from "./smooth/chart-shader-reveal";
import SunburstChart, {
  buildArcs,
  SunburstBreadcrumb,
  SunburstCenter,
  SunburstHint,
  SunburstLabels,
  SunburstSegment
} from "./smooth/sunburst-chart";
import { useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const REVENUE = {
  children: [
    {
      children: [
        { name: "Enterprise", value: 198e3 },
        { name: "Pro", value: 145e3 },
        { name: "Starter", value: 62e3 }
      ],
      name: "Product"
    },
    {
      children: [
        {
          children: [
            { name: "Onboarding", value: 7e4 },
            { name: "Audits", value: 9e4 }
          ],
          name: "Consulting"
        },
        { name: "Support", value: 9e4 }
      ],
      name: "Services"
    },
    {
      children: [
        { name: "Resellers", value: 74e3 },
        { name: "Marketplace", value: 38e3 }
      ],
      name: "Partners"
    }
  ],
  name: "Revenue"
};
const { arcs: ARCS } = buildArcs(REVENUE);
const BRANCH_ROLES = (REVENUE.children ?? []).map(
  (_, index) => paletteColor(index)
);
const BRANCH_PATTERNS = [
  "diagonal-up",
  "dots",
  "horizontal-dense"
];
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const SunburstChartDemo = () => {
  const [status, setStatus] = useState("ready");
  const fx = useChartEffect();
  const id = useChartId("sunburst-demo");
  const segmentFill = (branch) => fx.effect === "pattern" ? `url(#${id}-pattern-${branch})` : void 0;
  return <div className="relative grid min-h-[var(--demo-stage-height,28rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <SunburstChart
    aria-label="Annual revenue by line"
    data={REVENUE}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    status={status}
    summary="Product brings the most revenue, led by Enterprise; Services and Partners follow."
    valueFormat={{
      compact: true,
      currency: "USD",
      style: "currency"
    }}
  >
          <SunburstBreadcrumb />
          {fx.effect === "pattern" ? BRANCH_ROLES.map((role, index) => <PatternPreset
    color={role}
    id={`${id}-pattern-${index}`}
    key={role}
    preset={BRANCH_PATTERNS[index % BRANCH_PATTERNS.length]}
  />) : null}
          {ARCS.map((arc) => <SunburstSegment
    dither={fx.effect === "dither"}
    fill={segmentFill(arc.branchIndex)}
    index={arc.arcIndex}
    key={arc.id}
  />)}
          {fx.effect === "shader" ? <ShaderReveal blend="normal" effect={fx.shader} /> : null}
          <SunburstLabels
    plate={fx.effect === "dither" || fx.effect === "pattern"}
  />
          <SunburstCenter />
          <SunburstHint />
        </SunburstChart>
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
var stdin_default = SunburstChartDemo;
export {
  SunburstChartDemo,
  stdin_default as default
};
