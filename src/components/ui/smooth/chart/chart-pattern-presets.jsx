import React from "react";
"use client";
import {
  chartColorAlpha,
  chartColorVar
} from "./chart-colors";
const PATTERN_PRESETS = [
  "vertical",
  "vertical-dense",
  "vertical-sparse",
  "horizontal",
  "horizontal-dense",
  "horizontal-sparse",
  "diagonal-up",
  "diagonal-up-dense",
  "diagonal-up-sparse",
  "diagonal-down",
  "diagonal-down-dense",
  "diagonal-down-sparse",
  "grid",
  "dashed",
  "dotted",
  "dots",
  "diagonal-dots",
  "circles",
  "blocks",
  "checkerboard-xs",
  "checkerboard-sm",
  "checkerboard",
  "checkerboard-lg",
  "checkerboard-inset"
];
const PATTERN_PRESET_GROUPS = {
  dots: ["dots", "diagonal-dots", "circles"],
  grids: ["grid", "dashed", "dotted"],
  lines: PATTERN_PRESETS.filter(
    (p) => p.startsWith("vertical") || p.startsWith("horizontal") || p.startsWith("diagonal-up") || p.startsWith("diagonal-down")
  ),
  tiles: [
    "blocks",
    "checkerboard-xs",
    "checkerboard-sm",
    "checkerboard",
    "checkerboard-lg",
    "checkerboard-inset"
  ]
};
const DENSITY_SIZE = { "": 6, dense: 4, sparse: 10 };
function densityOf(preset) {
  if (preset.endsWith("-dense")) {
    return "dense";
  }
  return preset.endsWith("-sparse") ? "sparse" : "";
}
function line(x1, y1, x2, y2, dash) {
  return { dash, kind: "line", x1, x2, y1, y2 };
}
function square(size, inset = 0) {
  const half = size / 2;
  return {
    shapes: [
      {
        h: half - inset * 2,
        kind: "rect",
        w: half - inset * 2,
        x: inset,
        y: inset
      },
      {
        h: half - inset * 2,
        kind: "rect",
        w: half - inset * 2,
        x: half + inset,
        y: half + inset
      }
    ],
    size
  };
}
function patternPresetTile(preset) {
  const size = DENSITY_SIZE[densityOf(preset)];
  const half = size / 2;
  if (preset.startsWith("vertical")) {
    return { shapes: [line(half, 0, half, size)], size };
  }
  if (preset.startsWith("horizontal")) {
    return { shapes: [line(0, half, size, half)], size };
  }
  if (preset.startsWith("diagonal-up")) {
    return {
      shapes: [
        line(0, size, size, 0),
        line(-1, 1, 1, -1),
        line(size - 1, size + 1, size + 1, size - 1)
      ],
      size
    };
  }
  if (preset.startsWith("diagonal-down")) {
    return {
      shapes: [
        line(0, 0, size, size),
        line(-1, size - 1, 1, size + 1),
        line(size - 1, -1, size + 1, 1)
      ],
      size
    };
  }
  switch (preset) {
    case "grid":
      return { shapes: [line(0, 0, 8, 0), line(0, 0, 0, 8)], size: 8 };
    case "dashed":
      return {
        shapes: [line(0, 0, 8, 0, "3 2"), line(0, 0, 0, 8, "3 2")],
        size: 8
      };
    case "dotted":
      return {
        shapes: [line(0, 0, 8, 0, "1 1.67"), line(0, 0, 0, 8, "1 1.67")],
        size: 8
      };
    case "dots":
      return { shapes: [{ cx: 3, cy: 3, kind: "dot", r: 1 }], size: 6 };
    case "diagonal-dots":
      return {
        shapes: [
          { cx: 2, cy: 2, kind: "dot", r: 1 },
          { cx: 6, cy: 6, kind: "dot", r: 1 }
        ],
        size: 8
      };
    case "circles":
      return {
        shapes: [{ cx: 5, cy: 5, kind: "dot", r: 3, ring: true }],
        size: 10
      };
    case "blocks":
      return { shapes: [{ h: 6, kind: "rect", w: 6, x: 1, y: 1 }], size: 8 };
    case "checkerboard-xs":
      return square(2);
    case "checkerboard-sm":
      return square(4);
    case "checkerboard":
      return square(8);
    case "checkerboard-lg":
      return square(16);
    case "checkerboard-inset":
      return square(8, 0.5);
    default:
      return { shapes: [line(0, size, size, 0)], size };
  }
}
const PATTERN_PRESET_TINT = 0.2;
function PresetShapes({
  shapes,
  paint,
  strokeWidth
}) {
  return <>
      {shapes.map((shape, i) => {
    if (shape.kind === "line") {
      return <line
        key={i}
        stroke={paint}
        strokeDasharray={shape.dash}
        strokeLinecap="square"
        strokeWidth={strokeWidth}
        x1={shape.x1}
        x2={shape.x2}
        y1={shape.y1}
        y2={shape.y2}
      />;
    }
    if (shape.kind === "dot") {
      return <circle
        cx={shape.cx}
        cy={shape.cy}
        fill={shape.ring ? "none" : paint}
        key={i}
        r={shape.ring ? shape.r : shape.r * strokeWidth}
        stroke={shape.ring ? paint : void 0}
        strokeWidth={shape.ring ? strokeWidth : void 0}
      />;
    }
    return <rect
      fill={paint}
      height={shape.h}
      key={i}
      width={shape.w}
      x={shape.x}
      y={shape.y}
    />;
  })}
    </>;
}
function renderPatternPreset(preset, id, {
  color = "chart-1",
  opacity = 1,
  scale = 1,
  strokeWidth = 1,
  tileBackground,
  tint = PATTERN_PRESET_TINT
} = {}) {
  const tile = patternPresetTile(preset);
  const size = tile.size * scale;
  let tileFill = null;
  if (tileBackground) {
    tileFill = chartColorVar(tileBackground);
  } else if (tint > 0) {
    tileFill = chartColorAlpha(color, tint);
  }
  return <pattern
    data-preset={preset}
    data-slot="chart-pattern-preset"
    height={size}
    id={id}
    key={id}
    patternUnits="userSpaceOnUse"
    width={size}
  >
      {tileFill ? <rect fill={tileFill} height={size} width={size} /> : null}
      <g opacity={opacity} transform={`scale(${scale})`}>
        <PresetShapes
    paint={chartColorVar(color)}
    shapes={tile.shapes}
    strokeWidth={strokeWidth}
  />
      </g>
    </pattern>;
}
function PatternPreset({
  id,
  preset = "diagonal-up",
  ...options
}) {
  return renderPatternPreset(preset, id, options);
}
function PatternTile({
  preset = "diagonal-up",
  size = 24,
  label,
  color,
  opacity,
  scale,
  strokeWidth,
  tileBackground,
  tint,
  className,
  ...props
}) {
  const id = `pattern-tile-${preset}-${color ?? "chart-1"}-${scale ?? 1}-${strokeWidth ?? 1}-${tileBackground ?? tint ?? "t"}`;
  const defs = <defs>
      {renderPatternPreset(preset, id, {
    color,
    opacity,
    scale,
    strokeWidth,
    tileBackground,
    tint
  })}
    </defs>;
  const swatch = <rect fill={`url(#${id})`} height={size} width={size} />;
  if (label) {
    return <svg
      {...props}
      className={className}
      data-slot="chart-pattern-tile"
      height={size}
      role="img"
      viewBox={`0 0 ${size} ${size}`}
      width={size}
    >
        <title>{label}</title>
        {defs}
        {swatch}
      </svg>;
  }
  return <svg
    {...props}
    aria-hidden="true"
    className={className}
    data-slot="chart-pattern-tile"
    height={size}
    viewBox={`0 0 ${size} ${size}`}
    width={size}
  >
      {defs}
      {swatch}
    </svg>;
}
export {
  PATTERN_PRESETS,
  PATTERN_PRESET_GROUPS,
  PATTERN_PRESET_TINT,
  PatternPreset,
  PatternTile,
  patternPresetTile,
  renderPatternPreset
};
