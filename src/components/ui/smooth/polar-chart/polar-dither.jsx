import React from "react";
"use client";
import {
  chartColorAlpha,
  chartColorVar
} from "../chart";
import {
  bayerThresholds,
  ditherPath
} from "../chart-dither-pattern";
import { useMemo } from "react";
import { arcBoundingBox, DEG } from "./radial-geometry";
const TAU = Math.PI * 2;
function resolvePolarDither(dither, defaults = {}) {
  if (!dither) {
    return null;
  }
  const options = dither === true ? {} : dither;
  const kind = options.kind ?? defaults.kind ?? "radial";
  const fallbackFrom = kind === "angular" ? 0.15 : 1;
  const fallbackTo = kind === "angular" ? 1 : 0.15;
  return {
    cell: options.cell ?? defaults.cell ?? 3,
    color: options.color,
    from: options.from ?? defaults.from ?? fallbackFrom,
    gamma: options.gamma ?? 1,
    gap: options.gap ?? 0,
    kind,
    matrix: options.matrix ?? 8,
    tint: options.tint ?? defaults.tint ?? 0.1,
    to: options.to ?? defaults.to ?? fallbackTo
  };
}
function polarDitherLit(options, t, col, row) {
  const m = options.matrix;
  const density = ramp(options.from, options.to, t) ** Math.max(0.01, options.gamma);
  const i = (col % m + m) % m;
  const j = (row % m + m) % m;
  return density > bayerThresholds(m)[j * m + i];
}
const tileCache = /* @__PURE__ */ new Map();
const TILE_CACHE_LIMIT = 48;
function ramp(from, to, t) {
  return from + (to - from) * Math.min(1, Math.max(0, t));
}
function polarDitherTile(options, arc) {
  const pitch = Math.max(1, options.cell);
  const tile = pitch * options.matrix;
  const outer = Math.max(1, arc.outerRadius);
  const inner = Math.min(outer - 0.5, Math.max(0, arc.innerRadius));
  const lo = Math.min(arc.startAngle, arc.endAngle);
  const hi = Math.max(arc.startAngle, arc.endAngle);
  const span = Math.max(1e-6, Math.min(TAU, hi - lo));
  const key = [
    options.kind,
    options.from,
    options.to,
    pitch,
    options.gap,
    options.gamma,
    options.matrix,
    inner.toFixed(1),
    outer.toFixed(1),
    lo.toFixed(4),
    span.toFixed(4)
  ].join("|");
  const cached = tileCache.get(key);
  if (cached) {
    return cached;
  }
  const box = arcBoundingBox(lo / DEG, hi / DEG);
  const x0 = (Math.floor(box.minX * outer / tile) - 1) * tile;
  const y0 = (Math.floor(box.minY * outer / tile) - 1) * tile;
  const x1 = (Math.ceil(box.maxX * outer / tile) + 1) * tile;
  const y1 = (Math.ceil(box.maxY * outer / tile) + 1) * tile;
  const density = options.kind === "radial" ? (px, py) => ramp(
    options.from,
    options.to,
    (Math.hypot(px, py) - inner) / Math.max(1e-6, outer - inner)
  ) : (px, py) => {
    const angle = (Math.atan2(px, -py) + TAU) % TAU;
    const rel = ((angle - lo) % TAU + TAU) % TAU;
    if (rel <= span) {
      return ramp(options.from, options.to, rel / span);
    }
    return rel - span < TAU - rel ? options.to : options.from;
  };
  const { d, cells } = ditherPath({
    cell: pitch,
    density,
    gamma: options.gamma,
    gap: options.gap,
    height: y1 - y0,
    matrix: options.matrix,
    width: x1 - x0,
    x: x0,
    y: y0
  });
  const result = { cells, d, height: y1 - y0, width: x1 - x0, x: x0, y: y0 };
  if (tileCache.size >= TILE_CACHE_LIMIT) {
    const oldest = tileCache.keys().next().value;
    if (oldest !== void 0) {
      tileCache.delete(oldest);
    }
  }
  tileCache.set(key, result);
  return result;
}
function linearDitherTile(options, rect) {
  const pitch = Math.max(1, options.cell);
  const width = Math.max(1, rect.width);
  const { d, cells } = ditherPath({
    cell: pitch,
    density: (px) => ramp(options.from, options.to, (px - rect.x) / width),
    gamma: options.gamma,
    gap: options.gap,
    height: Math.max(1, rect.height),
    matrix: options.matrix,
    width,
    x: rect.x,
    y: rect.y
  });
  return {
    cells,
    d,
    height: Math.max(1, rect.height),
    width,
    x: rect.x,
    y: rect.y
  };
}
const EMPTY_ARC = {
  endAngle: TAU,
  innerRadius: 0,
  outerRadius: 1,
  startAngle: 0
};
function PolarDitherPattern({
  id,
  arc,
  color,
  index = 0,
  options,
  rect
}) {
  const role = options.color ?? color;
  const { endAngle, innerRadius, outerRadius, startAngle } = arc ?? EMPTY_ARC;
  const rx = rect?.x;
  const ry = rect?.y;
  const rw = rect?.width;
  const rh = rect?.height;
  const tile = useMemo(() => {
    if (rx !== void 0 && ry !== void 0 && rw !== void 0 && rh !== void 0) {
      return linearDitherTile(options, { height: rh, width: rw, x: rx, y: ry });
    }
    return polarDitherTile(options, {
      endAngle,
      innerRadius,
      outerRadius,
      startAngle
    });
  }, [options, endAngle, innerRadius, outerRadius, startAngle, rx, ry, rw, rh]);
  return <pattern
    data-cells={tile.cells}
    data-slot="polar-dither-pattern"
    height={tile.height}
    id={id}
    patternUnits="userSpaceOnUse"
    width={tile.width}
    x={tile.x}
    y={tile.y}
  >
      <g transform={`translate(${-tile.x},${-tile.y})`}>
        {options.tint > 0 ? <rect
    fill={chartColorAlpha(role, options.tint, index)}
    height={tile.height}
    width={tile.width}
    x={tile.x}
    y={tile.y}
  /> : null}
        <path d={tile.d} fill={chartColorVar(role, index)} />
      </g>
    </pattern>;
}
export {
  PolarDitherPattern,
  linearDitherTile,
  polarDitherLit,
  polarDitherTile,
  resolvePolarDither
};
