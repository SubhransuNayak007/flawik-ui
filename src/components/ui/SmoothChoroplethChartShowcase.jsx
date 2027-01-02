import React from "react";
"use client";
import {
  PatternPreset,
  useChartId
} from "./smooth/chart";
import { ChartDitherPattern } from "./smooth/chart-dither-pattern";
import { ShaderReveal } from "./smooth/chart-shader-reveal";
import ChoroplethChart, {
  ChoroplethFeature,
  ChoroplethGraticule,
  ChoroplethMarker,
  ChoroplethTooltip
} from "./smooth/choropleth-chart";
import { useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
import { WORLD_COUNTRIES } from "./smooth-examples/shared/world-countries";
const ACTIVE_ACCOUNTS = {
  Argentina: 6300,
  Australia: 7600,
  Brazil: 21800,
  Canada: 9100,
  Egypt: 3900,
  France: 13900,
  Germany: 17200,
  India: 26500,
  Indonesia: 8800,
  Japan: 14300,
  Kenya: 2600,
  Mexico: 12400,
  Nigeria: 4800,
  Poland: 5400,
  "South Africa": 5200,
  Spain: 15600,
  Turkey: 7100,
  "United States of America": 48200,
  Vietnam: 4100
};
const accountsOf = (feature) => ACTIVE_ACCOUNTS[String(feature.properties?.name ?? "")] ?? null;
const MAX_ACCOUNTS = Math.max(...Object.values(ACTIVE_ACCOUNTS));
const DITHER_LEVELS = [0.22, 0.4, 0.58, 0.78, 1];
const PATTERN_LEVELS = [
  "diagonal-up-sparse",
  "diagonal-up",
  "diagonal-up-dense",
  "checkerboard-sm"
];
const levelOf = (feature, steps) => {
  const value = accountsOf(feature);
  if (value === null) {
    return null;
  }
  return Math.min(
    steps - 1,
    Math.floor(Math.sqrt(value / MAX_ACCOUNTS) * steps)
  );
};
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const ChoroplethChartDemo = () => {
  const [status, setStatus] = useState("ready");
  const fx = useChartEffect();
  const id = useChartId("choropleth-demo");
  const featureFill = (feature) => {
    if (fx.effect === "dither") {
      const level2 = levelOf(feature, DITHER_LEVELS.length);
      return level2 === null ? void 0 : `url(#${id}-dither-${level2})`;
    }
    const level = levelOf(feature, PATTERN_LEVELS.length);
    return level === null ? void 0 : `url(#${id}-pattern-${level})`;
  };
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-3xl">
        <ChoroplethChart
    aria-label="Active accounts by country"
    clickToZoom
    data={WORLD_COUNTRIES}
    getFeatureValue={accountsOf}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    status={status}
    summary="The United States, India and Brazil have the most active accounts."
  >
          {fx.effect === "dither" ? DITHER_LEVELS.map((density, level) => <ChartDitherPattern
    cell={2}
    from={density}
    id={`${id}-dither-${level}`}
    key={density}
    kind="flat"
  />) : null}
          {fx.effect === "pattern" ? PATTERN_LEVELS.map((preset, level) => <PatternPreset
    id={`${id}-pattern-${level}`}
    key={preset}
    preset={preset}
    strokeWidth={0.75}
  />) : null}
          <ChoroplethGraticule />
          <ChoroplethFeature
    getFeatureFill={fx.effect === "dither" || fx.effect === "pattern" ? featureFill : void 0}
  />
          {fx.effect === "shader" ? <ShaderReveal blend="normal" effect={fx.shader} /> : null}
          <ChoroplethMarker
    coordinates={[-3.7, 40.4]}
    label="Madrid office"
    pulse="always"
  />
          <ChoroplethTooltip valueLabel="Active accounts" />
        </ChoroplethChart>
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
var stdin_default = ChoroplethChartDemo;
export {
  ChoroplethChartDemo,
  stdin_default as default
};
