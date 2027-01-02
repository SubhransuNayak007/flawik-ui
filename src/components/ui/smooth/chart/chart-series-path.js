import { area as d3Area, line as d3Line } from "d3-shape";
const DEFAULT_FADE = 15;
function resolveFadeEdges(fade) {
  if (!fade) {
    return { left: 0, right: 0 };
  }
  if (fade === true) {
    return { left: DEFAULT_FADE, right: DEFAULT_FADE };
  }
  if (fade === "left") {
    return { left: DEFAULT_FADE, right: 0 };
  }
  if (fade === "right") {
    return { left: 0, right: DEFAULT_FADE };
  }
  const clamp = (n) => Math.min(50, Math.max(0, n ?? 0));
  return { left: clamp(fade.left), right: clamp(fade.right) };
}
function linePath(points, curve, connectNulls) {
  const usable = connectNulls ? points.filter((p) => p.defined) : points;
  return d3Line().defined((p) => p.defined && Number.isFinite(p.x) && Number.isFinite(p.y)).x((p) => p.x).y((p) => p.y).curve(curve)(usable) ?? "";
}
function areaPath(points, curve, connectNulls) {
  const usable = connectNulls ? points.filter((p) => p.defined) : points;
  return d3Area().defined((p) => p.defined && Number.isFinite(p.x) && Number.isFinite(p.y)).x((p) => p.x).y0((p) => p.y0).y1((p) => p.y).curve(curve)(usable) ?? "";
}
function highlightWindow(points, active) {
  if (active === null || points.length < 2 || !points[active]?.defined) {
    return null;
  }
  const from = points[Math.max(0, active - 1)];
  const to = points[Math.min(points.length - 1, active + 1)];
  if (!(from && to && Number.isFinite(from.x) && Number.isFinite(to.x))) {
    return null;
  }
  const x = Math.min(from.x, to.x);
  return { width: Math.abs(to.x - from.x), x };
}
export {
  areaPath,
  highlightWindow,
  linePath,
  resolveFadeEdges
};
