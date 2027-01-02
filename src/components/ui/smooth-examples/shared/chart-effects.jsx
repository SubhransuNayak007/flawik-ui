import React from "react";
"use client";
import {
  SHADER_REVEAL_EFFECTS
} from "../../smooth/chart-shader-reveal";
import { useState } from "react";
import { DemoOptionSelect } from "../demo-options";
const CHART_EFFECT_OPTIONS = [
  { label: "None", value: "none" },
  { label: "Dither", value: "dither" },
  { label: "Pattern", value: "pattern" },
  { label: "Shader reveal", value: "shader" }
];
const SHADER_OPTIONS = SHADER_REVEAL_EFFECTS.map((effect) => ({
  label: effect.charAt(0).toUpperCase() + effect.slice(1),
  value: effect
}));
function useChartEffect() {
  const [effect, setEffect] = useState("none");
  const [shader, setShader] = useState("aurora");
  return {
    effect,
    key: effect === "shader" ? `shader-${shader}` : effect,
    setEffect,
    setShader,
    shader
  };
}
function ChartEffectOptions({ state }) {
  return <>
      <DemoOptionSelect
    label="Effect"
    onValueChange={(value) => state.setEffect(value)}
    options={CHART_EFFECT_OPTIONS}
    value={state.effect}
  />
      {state.effect === "shader" ? <DemoOptionSelect
    label="Shader"
    onValueChange={(value) => state.setShader(value)}
    options={SHADER_OPTIONS}
    value={state.shader}
  /> : null}
    </>;
}
export {
  CHART_EFFECT_OPTIONS,
  ChartEffectOptions,
  useChartEffect
};
