import React from "react";
"use client";
import {
  ChartGrid,
  ChartTooltip,
  ChartXAxis,
  ChartYAxis,
  PatternPreset,
  useChartId
} from "./smooth/chart";
import { ChartDitherPattern } from "./smooth/chart-dither-pattern";
import ChartShaderReveal from "./smooth/chart-shader-reveal";
import LineChart from "./smooth/line-chart";
import ProfitLossLine, {
  ProfitLossLegend,
  ProfitLossLegendHoverProvider
} from "./smooth/profit-loss-line";
import { useMemo, useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const WEEKS = 26;
const CURVE_OPTIONS = [
  { label: "Linear", value: "linear" },
  { label: "Smooth", value: "monotone" }
];
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const buildRows = (seed) => Array.from({ length: WEEKS }, (_, week) => {
  const season = Math.sin((week - 6) / 4.2) * 9200;
  const wobble = Math.sin(week * 1.7 + seed * 2.9) * 2600;
  return {
    balance: Math.round(season + wobble + 800),
    date: new Date(2026, 0, 5 + week * 7)
  };
});
const ProfitLossLineDemo = () => {
  const [curve, setCurve] = useState("linear");
  const [seed, setSeed] = useState(0);
  const [status, setStatus] = useState("ready");
  const data = useMemo(() => buildRows(seed), [seed]);
  const fx = useChartEffect();
  const id = useChartId("pnl-demo");
  const textured = fx.effect === "dither" || fx.effect === "pattern";
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <ProfitLossLegendHoverProvider>
          <LineChart
    aria-label="Weekly net result, first half of 2026"
    aspectRatio="16 / 9"
    data={data}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    status={status}
    summary="The store runs at a loss through the slow season and turns a profit from spring onward."
    valueFormat={{
      compact: true,
      currency: "USD",
      maximumFractionDigits: 0,
      style: "currency"
    }}
    xFormat={{ day: "numeric", month: "short" }}
  >
            <ChartGrid />
            {fx.effect === "dither" ? <>
                <ChartDitherPattern
    color="positive"
    direction="down"
    from={0.85}
    id={`${id}-profit`}
    kind="linear"
    to={0}
  />
                <ChartDitherPattern
    color="negative"
    direction="up"
    from={0.85}
    id={`${id}-loss`}
    kind="linear"
    to={0}
  />
              </> : null}
            {fx.effect === "pattern" ? <>
                <PatternPreset
    color="positive"
    id={`${id}-profit`}
    opacity={0.6}
    preset="diagonal-up"
  />
                <PatternPreset
    color="negative"
    id={`${id}-loss`}
    opacity={0.6}
    preset="diagonal-down"
  />
              </> : null}
            <ProfitLossLine
    curve={curve}
    dataKey="balance"
    name="Net result"
    negativeFill={textured ? `url(#${id}-loss)` : void 0}
    positiveFill={textured ? `url(#${id}-profit)` : void 0}
  />
            {fx.effect === "shader" ? <ChartShaderReveal blend="normal" effect={fx.shader} /> : null}
            <ChartXAxis />
            <ChartYAxis />
            <ChartTooltip />
            <ProfitLossLegend />
          </LineChart>
        </ProfitLossLegendHoverProvider>
      </div>
      <DemoOptionsPanel>
        <ChartEffectOptions state={fx} />
        <DemoOptionSelect
    label="Curve"
    onValueChange={(value) => setCurve(value)}
    options={CURVE_OPTIONS}
    value={curve}
  />
        <DemoOptionSelect
    label="State"
    onValueChange={(value) => setStatus(value)}
    options={STATUS_OPTIONS}
    value={status}
  />
        <DemoOptionButton onClick={() => setSeed((value) => value + 1)}>
          New data
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
};
var stdin_default = ProfitLossLineDemo;
export {
  ProfitLossLineDemo,
  stdin_default as default
};
