"use client";
import {
  ChartPattern,
  chartColorAlpha,
  chartColorVar,
  chartPatternFill
} from "../chart";
import {
  createRadialScale,
  DEG,
  radialNumberAt
} from "../polar-chart";
import { arc as d3Arc } from "d3-shape";
import * as React from "react";
import {
  seriesOpacity,
  useRadialChart,
  withRadialPart
} from "./radial-context";
import { useRadialDither } from "./radial-dither";
function RadialBarImpl({
  ghostDataKey,
  ghostColor = "foreground",
  ghostOpacity = 0.12,
  maxValue,
  padAngle,
  cornerRadius = 0,
  stackGap = 0,
  rampExtent = 0.6,
  fadedOpacity = 0.35,
  seriesFadedOpacity = 0.2,
  dither,
  fill,
  className
}) {
  const chart = useRadialChart();
  const {
    data,
    series,
    futureBins,
    innerRadius,
    outerRadius,
    binCount,
    hoveredIndex
  } = chart;
  const fallbackMax = Math.max(chart.stackedMax([ghostDataKey]), 1e-9);
  const scale = React.useMemo(() => {
    if (maxValue !== void 0) {
      return createRadialScale({
        innerRadius,
        maxValue,
        minValue: chart.minValue,
        outerRadius
      });
    }
    return (v) => chart.valueScale(v, fallbackMax);
  }, [maxValue, innerRadius, outerRadius, chart, fallbackMax]);
  const binSpan = binCount > 0 ? Math.abs(chart.binEndAngle(0) - chart.binStartAngle(0)) * DEG : 0;
  const pad = padAngle ?? binSpan * 0.18;
  const path = d3Arc().innerRadius((d) => d.inner).outerRadius((d) => d.outer).startAngle((d) => d.start).endAngle((d) => d.end).cornerRadius((d) => d.corner).padAngle(pad).padRadius(innerRadius);
  const geometry = (bin, inner, outer, corner) => path({
    corner: Math.min(corner, Math.max(0, (outer - inner) / 2)),
    end: chart.binEndAngle(bin) * DEG,
    inner,
    outer,
    start: chart.binStartAngle(bin) * DEG
  }) ?? "";
  const binOpacity = (bin) => hoveredIndex === null || hoveredIndex === bin ? 1 : fadedOpacity;
  const rampId = `${chart.chartId}-bar-ramp`;
  const rampStop = (innerRadius + (outerRadius - innerRadius) * rampExtent) / Math.max(outerRadius, 1);
  const baseStop = innerRadius / Math.max(outerRadius, 1);
  const dithered = useRadialDither(dither, "bar");
  return <g
    data-slot="radial-bar"
    className={className}
    clipPath={`url(#${chart.revealClipId})`}
  >
      <defs>
        {dithered.defs}
        {series.map(
    (s) => s.rampFrom < 1 ? <radialGradient
      key={s.dataKey}
      id={`${rampId}-${s.index}`}
      gradientUnits="userSpaceOnUse"
      cx={0}
      cy={0}
      r={outerRadius}
    >
              <stop
      offset={baseStop}
      stopColor={chartColorVar(s.color, s.index)}
      stopOpacity={s.rampFrom}
    />
              <stop
      offset={Math.min(1, rampStop)}
      stopColor={chartColorVar(s.color, s.index)}
      stopOpacity={1}
    />
            </radialGradient> : null
  )}
        {series.map(
    (s) => s.pattern ? <ChartPattern
      key={`p-${s.dataKey}`}
      id={`${rampId}-pattern-${s.index}`}
      preset={s.pattern}
      color={s.color}
    /> : null
  )}
      </defs>
      {ghostDataKey ? <g data-slot="radial-bar-ghost" opacity={ghostOpacity}>
          {data.map((row, bin) => {
    if (!futureBins[bin]) {
      return null;
    }
    const v = radialNumberAt(row, ghostDataKey);
    if (v === null || v <= 0) {
      return null;
    }
    return <path
      key={bin}
      data-mark="ghost-bar"
      d={geometry(bin, innerRadius, scale(v), cornerRadius)}
      fill={chartColorVar(ghostColor)}
    />;
  })}
        </g> : null}
      {series.map((s, si) => {
    const custom = dithered.fillFor(s.dataKey) ?? (typeof fill === "string" ? fill : fill?.[s.dataKey]);
    let paint = chartColorVar(s.color, s.index);
    if (custom) {
      paint = custom;
    } else if (s.pattern) {
      paint = chartColorAlpha(s.color, 0.3, s.index);
    } else if (s.rampFrom < 1) {
      paint = `url(#${rampId}-${s.index})`;
    }
    return <g
      key={s.dataKey}
      data-series={s.dataKey}
      opacity={seriesOpacity(
        chart,
        s.dataKey,
        s.opacity,
        seriesFadedOpacity
      )}
    >
            {data.map((row, bin) => {
      if (futureBins[bin]) {
        return null;
      }
      const v = radialNumberAt(row, s.dataKey);
      if (v === null || v <= 0) {
        return null;
      }
      let below = 0;
      let above = 0;
      series.forEach((other, oi) => {
        const ov = Math.max(0, radialNumberAt(row, other.dataKey) ?? 0);
        if (oi < si) {
          below += ov;
        }
        if (oi > si) {
          above += ov;
        }
      });
      const r0 = scale(below);
      const r1 = scale(below + v);
      const gapIn = stackGap > 0 && si > 0 && below > 0 ? stackGap / 2 : 0;
      const gapOut = stackGap > 0 && above > 0 ? stackGap / 2 : 0;
      const outermost = above <= 0;
      const corner = stackGap > 0 || outermost ? cornerRadius : 0;
      const d = geometry(
        bin,
        r0 + gapIn,
        Math.max(r0 + gapIn, r1 - gapOut),
        corner
      );
      return <g
        key={bin}
        opacity={binOpacity(bin)}
      >
                  <path
        data-mark="bar"
        data-bin={bin}
        data-radius={r1}
        d={d}
        fill={paint}
      />
                  {s.pattern && !custom ? <path
        d={d}
        fill={chartPatternFill(`${rampId}-pattern-${s.index}`)}
      /> : null}
                </g>;
    })}
          </g>;
  })}
    </g>;
}
const RadialBar = withRadialPart(RadialBarImpl, "svg");
export {
  RadialBar
};
