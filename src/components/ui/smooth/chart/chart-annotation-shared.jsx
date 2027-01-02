import React from "react";
"use client";
import { useChartFamilyMessages } from "./chart-family-messages";
const ISO_DATE_PREFIX = /^\d{4}-\d{2}-\d{2}/;
const chartAnnotationMessages = {
  brushEnd: "End of the visible range",
  brushRegion: "Visible range",
  brushStart: "Start of the visible range",
  markerGroup: (count, titles) => `${count} events: ${titles}`,
  markerMore: (count) => `+${count} more`,
  segmentHint: "Hold Shift with the arrow keys to select a range.",
  segmentSelected: (from, to) => `Selected from ${from} to ${to}`
};
function useAnnotationMessages() {
  return useChartFamilyMessages(chartAnnotationMessages);
}
function xValueToNumber(value) {
  if (value instanceof Date) {
    return value.getTime();
  }
  if (typeof value === "number") {
    return value;
  }
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : Number.NaN;
  }
  return Number.NaN;
}
function isContinuous(chart) {
  return chart.xKind === "time" || chart.xKind === "linear";
}
function rowIndexOf(chart, value) {
  const target = xValueToNumber(value);
  return chart.xValues.findIndex((x) => {
    if (String(x) === String(value)) {
      return true;
    }
    const n = xValueToNumber(x);
    return Number.isFinite(n) && Number.isFinite(target) && n === target;
  });
}
function categoryStep(chart) {
  if (chart.data.length > 1) {
    const step = chart.categoryAt(1) - chart.categoryAt(0);
    if (Number.isFinite(step) && step !== 0) {
      return Math.abs(step);
    }
  }
  return chart.orientation === "vertical" ? chart.innerWidth : chart.innerHeight;
}
function categoryPixelOf(chart, value) {
  if (isContinuous(chart)) {
    if (chart.xKind === "time") {
      const n = xValueToNumber(value);
      return Number.isFinite(n) ? chart.categoryPixel(new Date(n)) : Number.NaN;
    }
    return chart.categoryPixel(
      typeof value === "number" ? value : Number(value)
    );
  }
  const i = rowIndexOf(chart, value);
  return i === -1 ? Number.NaN : chart.categoryAt(i);
}
function categoryLength(chart) {
  return chart.orientation === "vertical" ? chart.innerWidth : chart.innerHeight;
}
function valueLength(chart) {
  return chart.orientation === "vertical" ? chart.innerHeight : chart.innerWidth;
}
function rowDates(chart, dateKey) {
  const parse = (raw) => {
    if (raw instanceof Date) {
      return Number.isNaN(raw.getTime()) ? null : raw;
    }
    if (typeof raw === "string" && ISO_DATE_PREFIX.test(raw)) {
      const d = new Date(raw.length === 10 ? `${raw}T00:00:00` : raw);
      return Number.isNaN(d.getTime()) ? null : d;
    }
    if (typeof raw === "number" && chart.xKind === "time") {
      return new Date(raw);
    }
    return null;
  };
  return chart.data.map((row, i) => {
    if (dateKey) {
      return parse(row[dateKey]);
    }
    const own = parse(chart.xValues[i]);
    if (own) {
      return own;
    }
    for (const value of Object.values(row)) {
      const d = parse(value);
      if (d) {
        return d;
      }
    }
    return null;
  });
}
function fadeLine(direction, box, custom) {
  const { x, y, width, height } = box;
  if (direction === "custom") {
    return {
      x1: custom.x1 ?? x,
      x2: custom.x2 ?? x + width,
      y1: custom.y1 ?? y,
      y2: custom.y2 ?? y
    };
  }
  if (direction === "horizontal") {
    return { x1: x, x2: x + width, y1: 0, y2: 0 };
  }
  return { x1: 0, x2: 0, y1: y, y2: y + height };
}
function useRevealed(chart) {
  return chart.revealProgress >= 1;
}
function fadeInStyle(chart, visible) {
  const ms = chart.motion.reduced ? 0 : Math.round(chart.motion.replace.duration * 1e3);
  return {
    opacity: visible ? 1 : 0,
    transition: ms ? `opacity ${ms}ms ease-out` : void 0
  };
}
function FadeMask({
  id,
  x,
  y,
  width,
  height,
  direction,
  fade,
  x1,
  y1,
  x2,
  y2
}) {
  const both = fade.start > 0 && fade.end > 0;
  const start = Math.min(both ? 0.5 : 1, Math.max(0, fade.start));
  const end = Math.min(both ? 0.5 : 1, Math.max(0, fade.end));
  const line = fadeLine(direction, { height, width, x, y }, { x1, x2, y1, y2 });
  return <>
      <linearGradient
    id={`${id}-gradient`}
    gradientUnits="userSpaceOnUse"
    {...line}
  >
        <stop offset="0" stopColor="white" stopOpacity={start ? 0 : 1} />
        <stop offset={start} stopColor="white" stopOpacity={1} />
        <stop offset={1 - end} stopColor="white" stopOpacity={1} />
        <stop offset="1" stopColor="white" stopOpacity={end ? 0 : 1} />
      </linearGradient>
      <mask
    id={id}
    maskUnits="userSpaceOnUse"
    x={x}
    y={y}
    width={Math.max(0, width)}
    height={Math.max(0, height)}
  >
        <rect
    x={x}
    y={y}
    width={Math.max(0, width)}
    height={Math.max(0, height)}
    fill={`url(#${id}-gradient)`}
  />
      </mask>
    </>;
}
function hasFade(fade) {
  return fade.start > 0 || fade.end > 0;
}
export {
  FadeMask,
  categoryLength,
  categoryPixelOf,
  categoryStep,
  chartAnnotationMessages,
  fadeInStyle,
  hasFade,
  isContinuous,
  rowDates,
  rowIndexOf,
  useAnnotationMessages,
  useRevealed,
  valueLength,
  xValueToNumber
};
