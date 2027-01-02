"use client";
import {
  CHART_CHROME,
  chartColorVar
} from "../chart";
import {
  createRadialScale,
  DEG,
  polarToCartesian,
  radialNumberAt
} from "../polar-chart";
import { areaRadial, lineRadial } from "d3-shape";
import * as React from "react";
import {
  seriesOpacity,
  useRadialChart,
  withRadialPart
} from "./radial-context";
import { useRadialDither } from "./radial-dither";
import { RadialRidingDot } from "./radial-marker";
import { radialCurve } from "./radial-path";
function RadialAreaImpl({
  dataKey,
  baseDataKey,
  stacked = true,
  color,
  dither,
  fill = true,
  fillOpacity = 0.32,
  rampFrom,
  stroke = "outer",
  strokeWidth = 1.5,
  strokeOpacity = 1,
  strokeDasharray,
  curve = "catmullRom",
  ghostDataKey,
  ghostColor = "foreground",
  ghostOpacity = 0.1,
  maxValue,
  activeDot = true,
  activeDotMotion = "crosshair",
  activeDotSpring,
  fadedOpacity = 0.2,
  className
}) {
  const chart = useRadialChart();
  const { data, series, futureBins, innerRadius, outerRadius } = chart;
  let dataMax = chart.valueMax([ghostDataKey]);
  if (dataKey) {
    dataMax = chart.valueMax([dataKey, ghostDataKey]);
  } else if (stacked) {
    dataMax = chart.stackedMax([ghostDataKey]);
  }
  const fallbackMax = Math.max(dataMax, 1e-9);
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
  const present = (i) => !futureBins[i];
  const layers = [];
  if (dataKey) {
    const s = series.find((x) => x.dataKey === dataKey);
    let layerColor = chartColorVar("chart-1");
    if (color) {
      layerColor = chartColorVar(color);
    } else if (s) {
      layerColor = chartColorVar(s.color, s.index);
    }
    layers.push({
      color: layerColor,
      inner: data.map((row) => {
        if (!baseDataKey) {
          return innerRadius;
        }
        const b = radialNumberAt(row, baseDataKey);
        return b === null ? null : scale(b);
      }),
      isSeries: Boolean(s),
      key: dataKey,
      opacity: s?.opacity ?? 1,
      outer: data.map((row, i) => {
        const v = radialNumberAt(row, dataKey);
        return v === null || s && !present(i) ? null : scale(v);
      }),
      rampFrom: rampFrom ?? s?.rampFrom ?? 0.25
    });
  } else {
    const running = data.map(() => 0);
    for (const s of series) {
      layers.push({
        color: chartColorVar(s.color, s.index),
        inner: data.map((_, i) => stacked ? scale(running[i]) : innerRadius),
        isSeries: true,
        key: s.dataKey,
        opacity: s.opacity,
        outer: data.map((row, i) => {
          const v = radialNumberAt(row, s.dataKey);
          if (v === null || !present(i)) {
            return null;
          }
          if (stacked) {
            running[i] += Math.max(0, v);
            return scale(running[i]);
          }
          return scale(v);
        }),
        rampFrom: rampFrom ?? (s.rampFrom < 1 ? s.rampFrom : 0.25)
      });
    }
  }
  const closedFor = (outer) => chart.fullCircle && outer.length > 2 && outer.every((v) => v !== null);
  const pathFor = (layer) => {
    const closed = closedFor(layer.outer);
    const area = areaRadial().defined((i) => layer.outer[i] !== null && layer.inner[i] !== null).angle((i) => chart.binAngle(i) * DEG).innerRadius((i) => layer.inner[i] ?? innerRadius).outerRadius((i) => layer.outer[i] ?? innerRadius).curve(radialCurve(curve, closed));
    const line = (edge) => lineRadial().defined((i) => edge[i] !== null && layer.outer[i] !== null).angle((i) => chart.binAngle(i) * DEG).radius((i) => edge[i] ?? innerRadius).curve(radialCurve(curve, closed));
    const indexes = data.map((_, i) => i);
    return {
      area: area(indexes) ?? "",
      inner: line(layer.inner)(indexes) ?? "",
      outer: line(layer.outer)(indexes) ?? ""
    };
  };
  let ghost = null;
  if (ghostDataKey) {
    const first = futureBins.findIndex(Boolean);
    const outer = data.map((row, i) => {
      if (first === -1 || i < first - 1) {
        return null;
      }
      const v = radialNumberAt(row, ghostDataKey);
      return v === null ? null : scale(v);
    });
    if (outer.some((v) => v !== null)) {
      const p = pathFor({
        color: "",
        inner: data.map(() => innerRadius),
        isSeries: false,
        key: "ghost",
        opacity: 1,
        outer,
        rampFrom: 1
      });
      ghost = { area: p.area, outer: p.outer };
    }
  }
  const dithered = useRadialDither(dither, "area");
  const gradientId = (i) => `${chart.chartId}-area-${i}`;
  const areaPaint = (layer, i) => {
    const ditherPaint = layer.isSeries ? dithered.fillFor(layer.key) : void 0;
    if (ditherPaint) {
      return ditherPaint;
    }
    return typeof fill === "string" ? fill : `url(#${gradientId(i)})`;
  };
  const base = innerRadius / Math.max(outerRadius, 1);
  const hovered = chart.hoveredIndex;
  const dotR = Math.min(5, Math.max(2.5, chart.radius * 0.014));
  const ridingAllowed = dataKey !== void 0 || !stacked;
  return <g data-slot="radial-area" className={className}>
      <defs>
        {dithered.defs}
        {layers.map((layer, i) => <radialGradient
    key={layer.key}
    id={gradientId(i)}
    gradientUnits="userSpaceOnUse"
    cx={0}
    cy={0}
    r={outerRadius}
  >
            <stop
    offset={base}
    stopColor={layer.color}
    stopOpacity={fillOpacity * layer.rampFrom}
  />
            <stop
    offset={1}
    stopColor={layer.color}
    stopOpacity={fillOpacity}
  />
          </radialGradient>)}
      </defs>
      {ghost ? <g
    data-slot="radial-area-ghost"
    clipPath={`url(#${chart.revealClipId})`}
  >
          <path
    data-mark="ghost-area"
    d={ghost.area}
    fill={chartColorVar(ghostColor)}
    fillOpacity={ghostOpacity}
  />
          <path
    d={ghost.outer}
    fill="none"
    stroke={chartColorVar(ghostColor)}
    strokeOpacity={ghostOpacity * 2}
    strokeWidth={1}
    strokeDasharray="3 3"
  />
        </g> : null}
      {layers.map((layer, i) => {
    const p = pathFor(layer);
    return <g
      key={layer.key}
      data-series={layer.isSeries ? layer.key : void 0}
      data-comparison={layer.isSeries ? void 0 : layer.key}
      opacity={seriesOpacity(
        chart,
        layer.isSeries ? layer.key : "",
        layer.opacity,
        layer.isSeries ? fadedOpacity : 1
      )}
    >
            <g clipPath={`url(#${chart.revealClipId})`}>
              {fill ? <path data-mark="area" d={p.area} fill={areaPaint(layer, i)} /> : null}
              {!fill && stroke === "none" && <path data-mark="area" d={p.area} fill="none" />}
              {stroke !== "none" && <path
      data-mark="area-edge"
      d={p.outer}
      fill="none"
      stroke={layer.color}
      strokeWidth={strokeWidth}
      strokeOpacity={strokeOpacity}
      strokeDasharray={strokeDasharray}
      strokeLinecap="round"
      strokeLinejoin="round"
    />}
              {stroke === "both" && <path
      d={p.inner}
      fill="none"
      stroke={layer.color}
      strokeWidth={strokeWidth}
      strokeOpacity={strokeOpacity}
      strokeDasharray={strokeDasharray}
    />}
            </g>
            {activeDot && ridingAllowed ? <RadialRidingDot
      dataKey={layer.key}
      scale={scale}
      markerMotion={activeDotMotion}
      spring={activeDotSpring}
      radius={dotR}
      fill={layer.color}
      stroke={CHART_CHROME.surface}
    /> : null}
            {activeDot && !ridingAllowed && hovered !== null && layer.outer[hovered] !== null && <circle
      data-mark="active-dot"
      {...(() => {
        const pt = polarToCartesian(
          chart.binAngle(hovered),
          layer.outer[hovered] ?? innerRadius
        );
        return { cx: pt.x, cy: pt.y };
      })()}
      r={dotR}
      fill={layer.color}
      stroke={CHART_CHROME.surface}
      strokeWidth={2}
    />}
          </g>;
  })}
    </g>;
}
const RadialArea = withRadialPart(RadialAreaImpl, "svg");
export {
  RadialArea
};
