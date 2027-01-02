import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
const DEFAULT_RADIUS = 24;
const DEFAULT_SMOOTHING = 0.6;
const EXPONENT_BASE = 2;
const EXPONENT_RANGE = 4;
const MIN_RATIO = 0;
const MAX_RATIO = 1;
const MIN_SAMPLES = 12;
const MAX_SAMPLES = 48;
const SAMPLES_PER_PX = 0.5;
const QUARTER_TURN = Math.PI / 2;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const superellipseExponent = (smoothing) => EXPONENT_BASE + clamp(smoothing, MIN_RATIO, MAX_RATIO) * EXPONENT_RANGE;
const sampleCount = (radius) => Math.round(clamp(radius * SAMPLES_PER_PX, MIN_SAMPLES, MAX_SAMPLES));
const quadrantPoints = (radius, exponent) => {
  const samples = sampleCount(radius);
  const points = [];
  for (let i = 1; i <= samples; i++) {
    const t = QUARTER_TURN * (i / samples);
    const x = radius * Math.cos(t) ** (2 / exponent);
    const y = radius * Math.sin(t) ** (2 / exponent);
    points.push({ x, y });
  }
  return points;
};
const formatPoint = ({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`;
const squirclePath = (width, height, radius = DEFAULT_RADIUS, smoothing = DEFAULT_SMOOTHING) => {
  if (width <= 0 || height <= 0) {
    return "";
  }
  const r = clamp(radius, 0, Math.min(width, height) / 2);
  if (r <= 0) {
    return `M0,0 L${width},0 L${width},${height} L0,${height} Z`;
  }
  const exponent = superellipseExponent(smoothing);
  const quadrant = quadrantPoints(r, exponent);
  const topRight = quadrant.map(({ x, y }) => ({ x: width - r + y, y: r - x }));
  const bottomRight = quadrant.map(({ x, y }) => ({
    x: width - r + x,
    y: height - r + y
  }));
  const bottomLeft = quadrant.map(({ x, y }) => ({
    x: r - y,
    y: height - r + x
  }));
  const topLeft = quadrant.map(({ x, y }) => ({ x: r - x, y: r - y }));
  const segments = [
    `M${r.toFixed(2)},0`,
    `L${(width - r).toFixed(2)},0`,
    ...topRight.map((point) => `L${formatPoint(point)}`),
    `L${width.toFixed(2)},${(height - r).toFixed(2)}`,
    ...bottomRight.map((point) => `L${formatPoint(point)}`),
    `L${r.toFixed(2)},${height.toFixed(2)}`,
    ...bottomLeft.map((point) => `L${formatPoint(point)}`),
    `L0,${r.toFixed(2)}`,
    ...topLeft.map((point) => `L${formatPoint(point)}`),
    "Z"
  ];
  return segments.join(" ");
};
function Squircle({
  as,
  border = false,
  children,
  className,
  radius = DEFAULT_RADIUS,
  smoothing = DEFAULT_SMOOTHING
}) {
  const Wrapper = as ?? "div";
  const elementRef = useRef(null);
  const [size, setSize] = useState({ height: 0, width: 0 });
  useEffect(() => {
    const element = elementRef.current;
    if (!element) {
      return;
    }
    const updateSize = () => {
      const rect = element.getBoundingClientRect();
      setSize({ height: rect.height, width: rect.width });
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const clipPath = useMemo(() => {
    if (size.width === 0 || size.height === 0) {
      return;
    }
    const path = squirclePath(size.width, size.height, radius, smoothing);
    return path ? `path('${path}')` : void 0;
  }, [radius, smoothing, size.height, size.width]);
  const style = { borderRadius: radius, clipPath };
  return <Wrapper
    className={cn(border && "border border-foreground/20", className)}
    ref={elementRef}
    style={style}
  >
      {children}
    </Wrapper>;
}
export {
  Squircle as default,
  squirclePath
};
