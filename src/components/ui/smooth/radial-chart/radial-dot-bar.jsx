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
  polarDitherLit,
  polarTextAnchor,
  polarToCartesian,
  radialNumberAt,
  resolvePolarDither
} from "../polar-chart";
import * as React from "react";
import {
  seriesOpacity,
  useRadialChart,
  withRadialPart
} from "./radial-context";
import { RADIAL_DITHER_DEFAULTS } from "./radial-dither";
function dotsPath(dots, r) {
  if (r <= 0) {
    return "";
  }
  const rr = +r.toFixed(3);
  const dd = +(r * 2).toFixed(3);
  return dots.map(
    (d) => `M${+(d.x - r).toFixed(3)} ${d.y}a${rr} ${rr} 0 1 0 ${dd} 0a${rr} ${rr} 0 1 0 -${dd} 0`
  ).join("");
}
function RadialDotBarImpl({
  ghostDataKey,
  ghostColor = "foreground",
  ghostOpacity = 0.22,
  ghostDotSize = 0.26,
  maxValue,
  rows = 14,
  layout = "grid",
  dotSize = 0.44,
  rampExtent = 0.5,
  annotations,
  fadedOpacity = 0.2,
  patterns,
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
    radius,
    layout: ringLayout
  } = chart;
  const rowCount = Math.max(1, Math.round(rows));
  const rowSpacing = (outerRadius - innerRadius) / rowCount;
  const binSpan = binCount > 0 ? Math.abs(chart.binEndAngle(0) - chart.binStartAngle(0)) : 0;
  const fallbackMax = Math.max(chart.stackedMax([ghostDataKey]), 1e-9);
  const scale = React.useMemo(() => {
    if (maxValue !== void 0) {
      return createRadialScale({
        innerRadius,
        maxValue,
        minValue: 0,
        outerRadius
      });
    }
    return (v) => chart.valueScale(v, fallbackMax);
  }, [maxValue, innerRadius, outerRadius, chart, fallbackMax]);
  const rowsFor = (value) => value <= 0 ? 0 : Math.min(
    rowCount,
    Math.max(1, Math.round((scale(value) - innerRadius) / rowSpacing))
  );
  const columnsAt = (row) => {
    if (layout === "columns") {
      return Math.max(
        1,
        Math.floor(
          (innerRadius + rowSpacing / 2) * binSpan * DEG / rowSpacing
        )
      );
    }
    const r = innerRadius + (row + 0.5) * rowSpacing;
    return Math.max(1, Math.floor(r * binSpan * DEG / rowSpacing));
  };
  const dotsIn = (bin, fromRow, toRow) => {
    const out = [];
    const a0 = chart.binStartAngle(bin);
    for (let row = fromRow; row < toRow; row += 1) {
      const r = innerRadius + (row + 0.5) * rowSpacing;
      const cols = columnsAt(row);
      const usable = binSpan * 0.82;
      for (let c = 0; c < cols; c += 1) {
        const angle = a0 + binSpan * 0.09 + (cols === 1 ? usable / 2 : usable * (c + 0.5) / cols);
        const p = polarToCartesian(angle, r);
        out.push({ col: bin * cols + c, row, x: p.x, y: p.y });
      }
    }
    return out;
  };
  const resolvePattern = (key) => {
    const raw = patterns?.[key];
    if (!raw) {
      return;
    }
    return typeof raw === "string" ? { preset: raw } : raw;
  };
  const dotDiameter = dotSize * rowSpacing;
  const patternDefs = [];
  const patternFor = (key, fallback) => {
    const p = resolvePattern(key);
    if (!p) {
      return null;
    }
    const id = `${chart.chartId}-dots-${key.replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const base = p.scale ?? 1;
    const scaleFactor = p.units === "chart" ? base : base * Math.max(
      0.4,
      (key === "ghost" ? ghostDotSize * rowSpacing : dotDiameter) / 8
    );
    patternDefs.push(
      <ChartPattern
        key={id}
        id={id}
        preset={p.preset ?? "diagonal-up"}
        color={p.color ?? fallback}
        scale={scaleFactor}
        strokeWidth={p.strokeWidth ?? 1}
        tileBackground={p.background}
      />
    );
    return {
      fill: chartPatternFill(id),
      ringWidth: p.ringWidth ?? 1,
      stroke: p.stroke === "none" ? void 0 : chartColorVar(p.stroke ?? p.color ?? fallback)
    };
  };
  const ditherOptions = resolvePolarDither(dither, {
    ...RADIAL_DITHER_DEFAULTS,
    tint: 0.22
  });
  const seriesLayers = series.map((s) => {
    const custom = typeof fill === "string" ? fill : fill?.[s.dataKey];
    const pattern = custom ? { fill: custom, ringWidth: 0, stroke: void 0 } : patternFor(s.dataKey, s.color);
    const dots = [];
    data.forEach((row, bin) => {
      if (futureBins[bin]) {
        return;
      }
      let below = 0;
      for (const other of series) {
        if (other.dataKey === s.dataKey) {
          break;
        }
        below += Math.max(0, radialNumberAt(row, other.dataKey) ?? 0);
      }
      const v = Math.max(0, radialNumberAt(row, s.dataKey) ?? 0);
      const from = rowsFor(below);
      const to = rowsFor(below + v);
      dots.push(...dotsIn(bin, from, to));
    });
    return { custom, dots, pattern, s };
  });
  const ghostPattern = ghostDataKey ? patternFor("ghost", ghostColor) : null;
  const ghostDots = [];
  if (ghostDataKey) {
    data.forEach((row, bin) => {
      if (!futureBins[bin]) {
        return;
      }
      const v = radialNumberAt(row, ghostDataKey);
      if (v === null) {
        return;
      }
      ghostDots.push(...dotsIn(bin, 0, rowsFor(v)));
    });
  }
  const rampRows = Math.max(1, rampExtent * rowCount);
  return <g
    data-slot="radial-dot-bar"
    className={className}
    clipPath={`url(#${chart.revealClipId})`}
  >
      {patternDefs.length > 0 && <defs>{patternDefs}</defs>}
      {ghostDataKey ? <g data-slot="radial-dot-ghost" opacity={ghostOpacity}>
          {ghostDots.map((d, i) => <circle
    key={i}
    data-mark="ghost-dot"
    cx={d.x}
    cy={d.y}
    r={ghostDotSize * rowSpacing / 2}
    fill={ghostPattern?.fill ?? chartColorVar(ghostColor)}
    stroke={ghostPattern?.stroke}
    strokeWidth={ghostPattern ? ghostPattern.ringWidth : void 0}
  />)}
        </g> : null}
      {seriesLayers.map(({ s, dots, pattern, custom }) => {
    const paint = chartColorVar(s.color, s.index);
    if (ditherOptions) {
      const role = ditherOptions.color ?? s.color;
      const lit = [];
      const unlit = [];
      for (const d of dots) {
        const t = (d.row + 0.5) / rowCount;
        (polarDitherLit(ditherOptions, t, d.col, d.row) ? lit : unlit).push(
          d
        );
      }
      return <g
        key={s.dataKey}
        data-series={s.dataKey}
        opacity={seriesOpacity(chart, s.dataKey, s.opacity, fadedOpacity)}
      >
              {ditherOptions.tint > 0 ? <path
        d={dotsPath(unlit, dotDiameter / 2)}
        data-count={unlit.length}
        data-mark="dots-dither-off"
        fill={chartColorAlpha(role, ditherOptions.tint, s.index)}
      /> : null}
              <path
        d={dotsPath(lit, dotDiameter / 2)}
        data-count={lit.length}
        data-mark="dots"
        fill={chartColorVar(role, s.index)}
      />
            </g>;
    }
    if (custom) {
      return <g
        key={s.dataKey}
        data-series={s.dataKey}
        opacity={seriesOpacity(chart, s.dataKey, s.opacity, fadedOpacity)}
      >
              <path
        data-count={dots.length}
        data-mark="dots"
        d={dotsPath(dots, dotDiameter / 2)}
        fill={custom}
      />
            </g>;
    }
    return <g
      key={s.dataKey}
      data-series={s.dataKey}
      opacity={seriesOpacity(chart, s.dataKey, s.opacity, fadedOpacity)}
    >
            {dots.map((d, i) => {
      const ramp = s.rampFrom >= 1 ? 1 : s.rampFrom + (1 - s.rampFrom) * Math.min(1, d.row / rampRows);
      return <circle
        key={i}
        data-mark="dot"
        cx={d.x}
        cy={d.y}
        r={dotDiameter / 2}
        fill={pattern?.fill ?? paint}
        fillOpacity={ramp}
        stroke={pattern?.stroke}
        strokeWidth={pattern ? pattern.ringWidth : void 0}
      />;
    })}
          </g>;
  })}
      {annotations?.map((note) => {
    if (note.index < 0 || note.index >= binCount) {
      return null;
    }
    const angle = chart.binAngle(note.index);
    const total = series.reduce(
      (sum, s) => sum + Math.max(0, radialNumberAt(data[note.index], s.dataKey) ?? 0),
      0
    );
    const tip = polarToCartesian(
      angle,
      Math.min(outerRadius, scale(total)) + 4
    );
    const end = polarToCartesian(angle, ringLayout.scrubberOuter * radius);
    const paint = note.color ? chartColorVar(note.color) : chartColorVar("foreground");
    return <g key={`${note.index}-${note.label}`} data-mark="annotation">
            <line
      x1={tip.x}
      y1={tip.y}
      x2={end.x}
      y2={end.y}
      stroke={paint}
      strokeWidth={1}
      strokeOpacity={0.6}
    />
            <text
      x={end.x}
      y={end.y}
      dy={end.y < 0 ? "-0.4em" : "1em"}
      textAnchor={polarTextAnchor(end.x, 1)}
      fill={paint}
      className="font-medium text-xs tabular-nums"
    >
              {note.label}
            </text>
          </g>;
  })}
    </g>;
}
const RadialDotBar = withRadialPart(RadialDotBarImpl, "svg");
export {
  RadialDotBar
};
