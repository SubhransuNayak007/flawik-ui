import React from "react";
"use client";
import {
  chartColorVar,
  useOptionalChart
} from "../chart";
import { useMemo } from "react";
const matrixCache = /* @__PURE__ */ new Map();
function bayerThresholds(size = 8) {
  const cached = matrixCache.get(size);
  if (cached) {
    return cached;
  }
  let m = [
    [0, 2],
    [3, 1]
  ];
  while (m.length < size) {
    const n = m.length;
    const next = Array.from(
      { length: n * 2 },
      () => new Array(n * 2).fill(0)
    );
    for (let y = 0; y < n; y += 1) {
      for (let x = 0; x < n; x += 1) {
        const v = m[y][x] * 4;
        next[y][x] = v;
        next[y][x + n] = v + 2;
        next[y + n][x] = v + 3;
        next[y + n][x + n] = v + 1;
      }
    }
    m = next;
  }
  const cells = size * size;
  const flat = m.flat().map((v) => (v + 0.5) / cells);
  matrixCache.set(size, flat);
  return flat;
}
function ditherPath({
  x = 0,
  y = 0,
  width,
  height,
  density,
  cell = 3,
  gap = 0,
  gamma = 1,
  matrix = 8
}) {
  const pitch = Math.max(1, cell);
  const size = Math.max(0.5, pitch - Math.max(0, gap));
  const thresholds = bayerThresholds(matrix);
  const cols = Math.ceil(Math.max(0, width) / pitch);
  const rows = Math.ceil(Math.max(0, height) / pitch);
  const parts = [];
  for (let j = 0; j < rows; j += 1) {
    for (let i = 0; i < cols; i += 1) {
      const cx = x + i * pitch + pitch / 2;
      const cy = y + j * pitch + pitch / 2;
      const raw = density(cx, cy);
      const d = Math.min(1, Math.max(0, Number.isFinite(raw) ? raw : 0)) ** Math.max(0.01, gamma);
      if (d > thresholds[j % matrix * matrix + i % matrix]) {
        const px = +(x + i * pitch).toFixed(2);
        const py = +(y + j * pitch).toFixed(2);
        parts.push(`M${px} ${py}h${size}v${size}h-${size}z`);
      }
    }
  }
  return { cells: parts.length, d: parts.join("") };
}
function ditherFill({
  color,
  index = 0,
  ...options
}) {
  const { d, cells } = ditherPath(options);
  return { d, "data-cells": cells, fill: chartColorVar(color, index) };
}
const TAU = Math.PI * 2;
function defaultFrom(kind) {
  if (kind === "flat") {
    return 0.5;
  }
  return kind === "linear" ? 1 : 0;
}
function linearDensity(direction, width, height, ramp) {
  return (px, py) => {
    if (direction === "down") {
      return ramp(py / height);
    }
    if (direction === "up") {
      return ramp(1 - py / height);
    }
    if (direction === "right") {
      return ramp(px / width);
    }
    return ramp(1 - px / width);
  };
}
function ditherPatternGeometry(props, frame) {
  const {
    kind = "linear",
    cell = 3,
    matrix = 8,
    direction = "down",
    startAngle = 0,
    span = TAU,
    center = [0, 0]
  } = props;
  const tile = Math.max(1, cell) * matrix;
  const radial = kind === "radial" || kind === "angular";
  const from = props.from ?? defaultFrom(kind);
  const to = props.to ?? (radial ? 1 : 0);
  const ramp = (t) => from + (to - from) * Math.min(1, Math.max(0, t));
  if (kind === "flat") {
    return { density: () => from, height: tile, width: tile, x: 0, y: 0 };
  }
  if (kind === "linear") {
    const vertical = direction === "down" || direction === "up";
    const width = vertical ? tile : Math.max(1, frame.width);
    const height = vertical ? Math.max(1, frame.height) : tile;
    return {
      density: linearDensity(direction, width, height, ramp),
      height,
      width,
      x: 0,
      y: 0
    };
  }
  const r = Math.max(
    1,
    props.radius ?? Math.min(frame.width, frame.height) / 2
  );
  const inner = Math.min(r - 0.5, Math.max(0, props.innerRadius ?? 0));
  const [cx, cy] = center;
  return {
    density: (px, py) => {
      const dx = px - cx;
      const dy = py - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > r) {
        return 0;
      }
      if (kind === "radial") {
        return dist < inner ? 0 : ramp((dist - inner) / (r - inner));
      }
      const angle = (Math.atan2(dx, -dy) + TAU) % TAU;
      const rel = ((angle - startAngle) % TAU + TAU) % TAU;
      if (rel > span) {
        return 0;
      }
      return ramp(rel / Math.max(1e-6, span));
    },
    height: r * 2,
    width: r * 2,
    x: cx - r,
    y: cy - r
  };
}
function ChartDitherPattern({
  id,
  color = "chart-1",
  colors,
  cell = 3,
  gap = 0,
  gamma = 1,
  matrix = 8,
  ...geometryProps
}) {
  const chart = useOptionalChart();
  const frameWidth = geometryProps.width ?? chart?.innerWidth ?? 300;
  const frameHeight = geometryProps.height ?? chart?.innerHeight ?? 150;
  const geometryKey = JSON.stringify({
    ...geometryProps,
    cell,
    frameHeight,
    frameWidth,
    gamma,
    gap,
    matrix
  });
  const { geometry, path } = useMemo(() => {
    const g = ditherPatternGeometry(
      { ...geometryProps, cell, matrix },
      { height: frameHeight, width: frameWidth }
    );
    return {
      geometry: g,
      path: ditherPath({
        cell,
        density: g.density,
        gamma,
        gap,
        height: g.height,
        matrix,
        width: g.width,
        x: g.x,
        y: g.y
      })
    };
  }, [geometryKey]);
  const many = colors !== void 0 && colors.length > 0;
  const roles = many ? colors : [color];
  return <>
      {roles.map((role, i) => <pattern
    data-cells={path.cells}
    data-slot="chart-dither-pattern"
    height={geometry.height}
    id={many ? `${id}-${i}` : id}
    key={many ? `${id}-${i}` : id}
    patternUnits="userSpaceOnUse"
    width={geometry.width}
    x={geometry.x}
    y={geometry.y}
  >
          <path
    d={path.d}
    fill={chartColorVar(role)}
    transform={`translate(${-geometry.x},${-geometry.y})`}
  />
        </pattern>)}
    </>;
}
var stdin_default = ChartDitherPattern;
export {
  ChartDitherPattern,
  bayerThresholds,
  stdin_default as default,
  ditherFill,
  ditherPath,
  ditherPatternGeometry
};
