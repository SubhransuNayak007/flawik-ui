import React from "react";
"use client";
import {
  DEG,
  PolarDitherPattern,
  resolvePolarDither
} from "../polar-chart";
import { useRadialChart } from "./radial-context";
const RADIAL_DITHER_DEFAULTS = {
  from: 0.2,
  kind: "radial",
  to: 1
};
function useRadialDither(dither, layer, defaults = RADIAL_DITHER_DEFAULTS, band) {
  const chart = useRadialChart();
  const options = resolvePolarDither(dither, defaults);
  if (!options) {
    return { defs: null, fillFor: () => void 0 };
  }
  const arc = {
    endAngle: chart.endAngle * DEG,
    innerRadius: band?.[0] ?? chart.innerRadius,
    outerRadius: band?.[1] ?? chart.outerRadius,
    startAngle: chart.startAngle * DEG
  };
  const idFor = (index) => `${chart.chartId}-${layer}-dither-${index}`;
  const byKey = new Map(chart.series.map((s) => [s.dataKey, s.index]));
  return {
    defs: chart.series.map((s) => <PolarDitherPattern
      arc={arc}
      color={s.color}
      id={idFor(s.index)}
      index={s.index}
      key={s.dataKey}
      options={options}
    />),
    fillFor: (dataKey) => {
      const index = byKey.get(dataKey);
      return index === void 0 ? void 0 : `url(#${idFor(index)})`;
    }
  };
}
export {
  RADIAL_DITHER_DEFAULTS,
  useRadialDither
};
