import React from "react";
"use client";
import {
  CHART_CHROME,
  chartColorVar,
  chartPatternFill
} from "../chart";
import {
  DEG,
  polarToCartesian,
  radialArcPath,
  radialStrokePath
} from "../polar-chart";
import { arc as d3Arc } from "d3-shape";
function gaugeGradientColor([from, to], t) {
  const p = Math.round(Math.min(1, Math.max(0, t)) * 100);
  return `color-mix(in oklab, ${chartColorVar(to)} ${p}%, ${chartColorVar(from)})`;
}
function gaugeZoneAt(zones, position) {
  if (!zones) {
    return;
  }
  let found;
  for (const z of zones) {
    if (position >= Math.min(z.from, z.to) && position <= Math.max(z.from, z.to)) {
      found = z;
    }
  }
  return found;
}
function gaugeRadii(model) {
  const size = model.radius * 2;
  let outer = model.radius;
  const rulerOutside = model.ruler?.position === "outside";
  const rulerGap = (model.ruler?.gap ?? 0.028) * size;
  const rulerMajor = (model.ruler?.majorLength ?? 0.05) * size;
  const hasLabels = Boolean(model.ruler?.labels);
  const labelSpace = hasLabels ? 0.07 * size : 0;
  if (rulerOutside) {
    outer -= rulerMajor + rulerGap + labelSpace;
  }
  const zoneBand = model.zones?.length && model.zoneDisplay !== "fill";
  const zoneWidth = 0.018 * size;
  const zoneGap = 0.012 * size;
  const zoneOuter = outer;
  if (zoneBand) {
    outer -= zoneWidth + zoneGap;
  }
  const ringWidth = (model.progressRing?.width ?? 0.01) * size;
  const ringGap = (model.progressRing?.gap ?? 0.022) * size;
  const ringRadius = outer - ringWidth / 2;
  if (model.progressRing) {
    outer -= ringWidth + ringGap;
  }
  const trackOuter = outer;
  let depth = 0;
  if (model.arcStyle === "solid") {
    depth = model.arcThickness * size;
  } else if (model.arcStyle === "notches") {
    depth = 0.16 * size * (Math.min(100, Math.max(5, model.notchLengthPercent)) / 100);
  }
  const trackInner = trackOuter - depth;
  const rulerInsideOuter = trackInner - (model.arcStyle === "none" ? 0 : rulerGap);
  const innerLimit = model.ruler && !rulerOutside ? rulerInsideOuter - rulerMajor - (hasLabels ? labelSpace : 0) : trackInner;
  return {
    edge: model.radius,
    innerLimit,
    ringRadius,
    ringWidth,
    rulerInsideOuter,
    rulerOuterBase: trackOuter + rulerGap,
    size,
    trackInner,
    trackOuter,
    zoneInner: zoneOuter - zoneWidth,
    zoneOuter
  };
}
const notchArc = d3Arc().innerRadius((d) => d.inner).outerRadius((d) => d.outer).startAngle((d) => d.start).endAngle((d) => d.end).cornerRadius((d) => d.corner);
const NEEDLE_WIDTH = {
  gradient: 4,
  line: 2.5,
  polygon: 8,
  triangle: 10
};
function gaugeNotchFill(notch) {
  if (notch.isLit) {
    if (notch.zoneColor) {
      return chartColorVar(notch.zoneColor);
    }
    return notch.useGradient ? gaugeGradientColor(notch.activeGradient, notch.t) : notch.activePaint;
  }
  if (notch.useGradient && notch.inactiveGradient) {
    return gaugeGradientColor(notch.inactiveGradient, notch.t);
  }
  if (notch.useGradient && !notch.inactiveFill) {
    return gaugeGradientColor(notch.activeGradient, notch.t);
  }
  return notch.inactivePaint;
}
function rulerLabelOptions(labels) {
  if (labels === true || labels === "majors") {
    return { show: "majors" };
  }
  if (labels === "ends") {
    return { show: "ends" };
  }
  return typeof labels === "object" ? labels : void 0;
}
function rulerTickOpacity(active, major) {
  if (active) {
    return 0.9;
  }
  return major ? 0.4 : 0.22;
}
function GaugeDial({ model }) {
  const r = gaugeRadii(model);
  const { start, end, shown, id, size } = { ...model, size: r.size };
  const sweep = end - start;
  const angleAt = (v) => start + Math.min(100, Math.max(0, v)) / 100 * sweep;
  const valueAngle = angleAt(shown);
  let activePaint = chartColorVar(model.activeFill ?? "chart-1");
  if (model.activePattern) {
    activePaint = chartPatternFill(`${id}-active-pattern`);
  }
  if (model.fill) {
    activePaint = model.fill;
  }
  let inactivePaint = model.inactiveFill ? chartColorVar(model.inactiveFill) : CHART_CHROME.grid;
  if (model.inactivePattern) {
    inactivePaint = chartPatternFill(`${id}-inactive-pattern`);
  }
  const zoneFill = model.zones?.length && model.zoneDisplay !== "band";
  const { glow } = model;
  const glowFilter = glow ? `url(#${id}-glow)` : void 0;
  const notches = [];
  const litNotches = [];
  if (model.arcStyle === "notches") {
    const n = Math.max(1, Math.round(model.totalNotches));
    const slot = sweep / n;
    const width = slot * (1 - Math.min(95, Math.max(0, model.spacing)) / 100);
    const lit = Math.round(shown / 100 * n);
    for (let i = 0; i < n; i += 1) {
      const center = start + (i + 0.5) * slot;
      const isLit = i < lit;
      const t = n > 1 ? i / (n - 1) : 0;
      const zone = zoneFill ? gaugeZoneAt(model.zones, (i + 0.5) / n * 100) : void 0;
      const fill = isLit && model.fill ? model.fill : gaugeNotchFill({
        activeGradient: model.activeGradient,
        activePaint,
        inactiveFill: model.inactiveFill,
        inactiveGradient: model.inactiveGradient,
        inactivePaint,
        isLit,
        t,
        useGradient: model.useGradient,
        zoneColor: zone?.color
      });
      const opacity = (isLit ? model.activeFillOpacity : model.inactiveFillOpacity) * (isLit ? 1 : model.trackIn);
      let shape;
      if (model.uniformWidth) {
        const mid = (r.trackInner + r.trackOuter) / 2;
        const w = Math.max(1, mid * width * DEG);
        const h = r.trackOuter - r.trackInner;
        shape = <rect
          x={-w / 2}
          y={-r.trackOuter}
          width={w}
          height={h}
          rx={Math.min(model.notchCornerRadius, w / 2, h / 2)}
          transform={`rotate(${center})`}
        />;
      } else {
        const d = notchArc({
          corner: Math.min(
            model.notchCornerRadius,
            (r.trackOuter - r.trackInner) / 2
          ),
          end: (center + width / 2) * DEG,
          inner: r.trackInner,
          outer: r.trackOuter,
          start: (center - width / 2) * DEG
        }) ?? "";
        shape = <path d={d} />;
      }
      const node = <g
        key={i}
        data-mark="notch"
        data-lit={isLit ? "true" : "false"}
        fill={fill}
        fillOpacity={opacity}
      >
          {shape}
        </g>;
      notches.push(node);
      if (isLit && glow) {
        litNotches.push(
          <g key={`g${i}`} fill={fill}>
            {shape}
          </g>
        );
      }
    }
  }
  const solidRadius = (r.trackInner + r.trackOuter) / 2;
  const solidWidth = r.trackOuter - r.trackInner;
  let solidActiveStroke = activePaint;
  if (model.fill) {
    solidActiveStroke = model.fill;
  } else if (zoneFill) {
    solidActiveStroke = chartColorVar(
      gaugeZoneAt(model.zones, shown)?.color ?? model.activeFill ?? "chart-1"
    );
  } else if (model.useGradient) {
    solidActiveStroke = `url(#${id}-solid-gradient)`;
  }
  const { ruler } = model;
  const rulerNodes = [];
  if (ruler) {
    const intervals = Math.max(1, Math.round(ruler.ticks ?? 50));
    const majorEvery = Math.max(1, Math.round(ruler.majorEvery ?? 5));
    const outside = ruler.position === "outside";
    const tickPaint = chartColorVar(ruler.color ?? "foreground");
    const labelOptions = rulerLabelOptions(ruler.labels);
    const labelMin = labelOptions?.min ?? 0;
    const labelMax = labelOptions?.max ?? 100;
    const writeLabel = labelOptions?.format ?? model.format.tick;
    for (let i = 0; i <= intervals; i += 1) {
      const fraction = i / intervals;
      const angle = start + fraction * sweep;
      const major = i % majorEvery === 0;
      const length = (major ? ruler.majorLength ?? 0.05 : ruler.minorLength ?? 0.028) * size;
      const base = outside ? r.rulerOuterBase : r.rulerInsideOuter;
      const a = polarToCartesian(angle, base);
      const b = polarToCartesian(
        angle,
        outside ? base + length : base - length
      );
      const active = (ruler.highlightActive ?? true) && fraction * 100 <= shown + 1e-6;
      rulerNodes.push(
        <line
          key={`t${i}`}
          data-mark="ruler-tick"
          x1={a.x}
          y1={a.y}
          x2={b.x}
          y2={b.y}
          stroke={tickPaint}
          strokeOpacity={rulerTickOpacity(active, major) * model.trackIn}
          strokeWidth={major ? 1.5 : 1}
          strokeLinecap="round"
        />
      );
      const labelled = labelOptions && (labelOptions.show === "ends" ? i === 0 || i === intervals : major);
      if (labelled) {
        const majorLen = (ruler.majorLength ?? 0.05) * size;
        const lr = outside ? base + majorLen + 0.035 * size : base - majorLen - 0.035 * size;
        const p = polarToCartesian(angle, lr);
        rulerNodes.push(
          <text
            key={`l${i}`}
            data-mark="ruler-label"
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={labelOptions.color ? chartColorVar(labelOptions.color) : CHART_CHROME.label}
            fillOpacity={model.trackIn}
            className="text-xs tabular-nums"
          >
            {writeLabel(labelMin + fraction * (labelMax - labelMin))}
          </text>
        );
      }
    }
  }
  const { centerDisc: disc } = model;
  const discRadius = disc ? (disc.radius ?? 0.19) * size : 0;
  const { sector } = model;
  const sectorOuter = r.innerLimit - (model.arcStyle === "none" ? 0 : 0.01 * size);
  const sectorInner = Math.max(
    discRadius,
    (sector?.innerRadius ?? 0) * sectorOuter
  );
  const sectorPaint = chartColorVar(sector?.color ?? "chart-1");
  const sectorOpacity = sector?.opacity ?? 0.85;
  const sectorNodes = [];
  if (sector && valueAngle > start + 1e-3 && sectorOuter > sectorInner) {
    const gradient = sector.gradient ?? "conic";
    if (gradient === "conic") {
      const slices = Math.max(8, Math.ceil((valueAngle - start) / 360 * 96));
      const step = (valueAngle - start) / slices;
      for (let i = 0; i < slices; i += 1) {
        sectorNodes.push(
          <path
            key={i}
            d={radialArcPath(
              sectorInner,
              sectorOuter,
              start + i * step,
              start + (i + 1) * step + step * 0.02
            )}
            fill={sectorPaint}
            fillOpacity={sectorOpacity * ((i + 1) / slices) ** 1.4}
          />
        );
      }
    } else {
      const d = radialArcPath(sectorInner, sectorOuter, start, valueAngle);
      sectorNodes.push(
        <path
          key="s"
          d={d}
          fill={gradient === "radial" ? `url(#${id}-sector-radial)` : sectorPaint}
          fillOpacity={gradient === "radial" ? 1 : sectorOpacity}
        />
      );
      if (sector.pattern) {
        sectorNodes.push(
          <path
            key="p"
            d={d}
            fill={chartPatternFill(`${id}-sector-pattern`)}
          />
        );
      }
    }
  }
  const { dots } = model;
  const dotNodes = [];
  if (dots) {
    const rings = Math.max(1, Math.round(dots.rings ?? 5));
    const spacing = (dots.spacing ?? 0.03) * size;
    const dotR = dots.radius ?? 1.6;
    const paint = chartColorVar(dots.color ?? "chart-1");
    const first = r.innerLimit - spacing;
    for (let k = 0; k < rings; k += 1) {
      const radius = first - k * spacing;
      if (radius <= Math.max(discRadius, spacing)) {
        break;
      }
      const count = Math.max(
        2,
        Math.floor(radius * Math.abs(sweep) * DEG / spacing)
      );
      const fade = dots.fadeInward === false ? 1 : 1 - k / rings * 0.6;
      for (let j = 0; j <= count; j += 1) {
        const fraction = j / count;
        const p = polarToCartesian(start + fraction * sweep, radius);
        const lit = fraction * 100 <= shown + 1e-6;
        dotNodes.push(
          <circle
            key={`${k}-${j}`}
            data-mark="gauge-dot"
            cx={p.x}
            cy={p.y}
            r={dotR}
            fill={paint}
            fillOpacity={(lit ? dots.litOpacity ?? 0.9 : dots.dimOpacity ?? 0.12) * fade}
          />
        );
      }
    }
  }
  const { needle } = model;
  let needleNode = null;
  if (needle) {
    const variant = needle.variant ?? "gradient";
    const tip = needle.tip ?? "inner";
    let reach = Math.max(0, r.innerLimit - 0.01 * size);
    if (tip === "edge") {
      reach = r.edge;
    } else if (tip === "outer") {
      reach = r.trackOuter;
    }
    const length = Math.min(1, Math.max(0.05, needle.length ?? 0.55));
    const from = reach * (1 - length);
    const paint = chartColorVar(needle.color ?? "foreground");
    const width = needle.width ?? NEEDLE_WIDTH[variant];
    let shape;
    if (variant === "line") {
      shape = <line
        x1={0}
        y1={-from}
        x2={0}
        y2={-reach}
        stroke={paint}
        strokeWidth={width}
        strokeLinecap="round"
      />;
    } else if (variant === "gradient") {
      shape = <>
          <defs>
            <linearGradient
        id={`${id}-needle`}
        gradientUnits="userSpaceOnUse"
        x1={0}
        y1={-from}
        x2={0}
        y2={-reach}
      >
              <stop offset="0" stopColor={paint} stopOpacity={0} />
              <stop offset="1" stopColor={paint} stopOpacity={1} />
            </linearGradient>
          </defs>
          <line
        x1={0}
        y1={-from}
        x2={0}
        y2={-reach}
        stroke={`url(#${id}-needle)`}
        strokeWidth={width}
        strokeLinecap="round"
      />
        </>;
    } else if (variant === "triangle") {
      shape = <polygon
        points={`${-width / 2},${-from} ${width / 2},${-from} 0,${-reach}`}
        fill={paint}
        strokeLinejoin="round"
      />;
    } else {
      const midY = -(from + (reach - from) * 0.25);
      shape = <polygon
        points={`0,${-from} ${width / 2},${midY} 0,${-reach} ${-width / 2},${midY}`}
        fill={paint}
      />;
    }
    needleNode = <g
      data-mark="needle"
      data-angle={valueAngle}
      transform={`rotate(${valueAngle})`}
    >
        {shape}
        {needle.pivot ? <circle r={Math.max(3, width * 0.8)} fill={paint} /> : null}
      </g>;
  }
  const ring = model.progressRing;
  const ringPaint = chartColorVar(ring?.color ?? "chart-1");
  return <g data-slot="gauge-dial">
      <defs>
        {glow ? <filter
    id={`${id}-glow`}
    x="-50%"
    y="-50%"
    width="200%"
    height="200%"
  >
            <feGaussianBlur stdDeviation={glow.blur ?? 6} />
          </filter> : null}
        {model.useGradient ? <linearGradient
    id={`${id}-solid-gradient`}
    gradientUnits="userSpaceOnUse"
    x1={-model.radius}
    y1={0}
    x2={model.radius}
    y2={0}
  >
            <stop
    offset="0"
    stopColor={chartColorVar(model.activeGradient[0])}
  />
            <stop
    offset="1"
    stopColor={chartColorVar(model.activeGradient[1])}
  />
          </linearGradient> : null}
        {sector && (sector.gradient ?? "conic") === "radial" && <radialGradient
    id={`${id}-sector-radial`}
    gradientUnits="userSpaceOnUse"
    cx={0}
    cy={0}
    r={Math.max(1, sectorOuter)}
  >
            <stop
    offset={sectorInner / Math.max(1, sectorOuter)}
    stopColor={sectorPaint}
    stopOpacity={0}
  />
            <stop
    offset="1"
    stopColor={sectorPaint}
    stopOpacity={sectorOpacity}
  />
          </radialGradient>}
      </defs>
      {sectorNodes.length > 0 && <g data-mark="sector">{sectorNodes}</g>}
      {dotNodes.length > 0 && <g data-slot="gauge-dots">{dotNodes}</g>}
      {model.zones?.length && model.zoneDisplay !== "fill" ? model.zones.map((z, i) => <path
    key={i}
    data-mark="zone"
    d={radialArcPath(
      r.zoneInner,
      r.zoneOuter,
      angleAt(Math.min(z.from, z.to)),
      angleAt(Math.max(z.from, z.to))
    )}
    fill={chartColorVar(z.color)}
    fillOpacity={0.85 * model.trackIn}
  />) : null}
      {model.arcStyle === "notches" && <g data-slot="gauge-track">
          {glow && litNotches.length > 0 && <g filter={glowFilter} opacity={glow.intensity ?? 0.8}>
              {litNotches}
            </g>}
          {notches}
        </g>}
      {model.arcStyle === "solid" && <g data-slot="gauge-track">
          <path
    data-mark="solid-track"
    d={radialStrokePath(solidRadius, start, end)}
    fill="none"
    stroke={model.useGradient && !model.inactiveFill ? `url(#${id}-solid-gradient)` : inactivePaint}
    strokeOpacity={model.inactiveFillOpacity * model.trackIn}
    strokeWidth={solidWidth}
    strokeLinecap="round"
  />
          {shown > 0 && glow && <path
    d={radialStrokePath(solidRadius, start, valueAngle)}
    fill="none"
    stroke={solidActiveStroke}
    strokeWidth={solidWidth}
    strokeLinecap="round"
    filter={glowFilter}
    opacity={glow.intensity ?? 0.8}
  />}
          {shown > 0 && <path
    data-mark="solid-fill"
    d={radialStrokePath(solidRadius, start, valueAngle)}
    fill="none"
    stroke={solidActiveStroke}
    strokeOpacity={model.activeFillOpacity}
    strokeWidth={solidWidth}
    strokeLinecap="round"
  />}
        </g>}
      {rulerNodes.length > 0 && <g data-slot="gauge-ruler">{rulerNodes}</g>}
      {ring ? <g data-slot="gauge-progress-ring">
          <path
    d={radialStrokePath(r.ringRadius, start, end)}
    fill="none"
    stroke={chartColorVar(ring.trackColor ?? "comparison")}
    strokeOpacity={(ring.trackOpacity ?? 0.35) * model.trackIn}
    strokeWidth={r.ringWidth}
    strokeLinecap="round"
  />
          {shown > 0 && glow && <path
    d={radialStrokePath(r.ringRadius, start, valueAngle)}
    fill="none"
    stroke={ringPaint}
    strokeWidth={r.ringWidth * 2}
    filter={glowFilter}
    opacity={glow.intensity ?? 0.8}
  />}
          {shown > 0 && <path
    data-mark="progress-ring"
    d={radialStrokePath(r.ringRadius, start, valueAngle)}
    fill="none"
    stroke={ringPaint}
    strokeWidth={r.ringWidth}
    strokeLinecap="round"
  />}
        </g> : null}
      {needleNode}
      {disc ? <circle
    data-mark="center-disc"
    r={discRadius}
    fill={disc.fill ? chartColorVar(disc.fill) : "var(--background)"}
    stroke={chartColorVar(disc.stroke ?? "foreground")}
    strokeOpacity={disc.strokeOpacity ?? 0.75}
    strokeWidth={disc.strokeWidth ?? 3}
  /> : null}
    </g>;
}
export {
  GaugeDial,
  gaugeGradientColor,
  gaugeNotchFill,
  gaugeRadii,
  gaugeZoneAt
};
