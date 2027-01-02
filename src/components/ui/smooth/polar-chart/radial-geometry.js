import { scaleLinear, scaleRadial } from "d3-scale";
const DEG = Math.PI / 180;
function polarToCartesian(angle, radius) {
  const a = angle * DEG;
  return {
    x: Math.round(radius * Math.sin(a) * 1e3) / 1e3 || 0,
    y: Math.round(-radius * Math.cos(a) * 1e3) / 1e3 || 0
  };
}
function cartesianToAngle(x, y) {
  const a = Math.atan2(x, -y) / DEG;
  return (a + 360) % 360;
}
function normalizeAngleFrom(angle, start) {
  let a = angle;
  while (a < start) {
    a += 360;
  }
  while (a >= start + 360) {
    a -= 360;
  }
  return a;
}
function radialNumberAt(datum, key) {
  if (!datum) {
    return null;
  }
  const raw = datum[key];
  if (raw === null || raw === void 0 || raw === "") {
    return null;
  }
  const n = typeof raw === "number" ? raw : Number(raw);
  return Number.isFinite(n) ? n : null;
}
function arcBoundingBox(startAngle, endAngle) {
  const span = endAngle - startAngle;
  if (Math.abs(span) >= 360) {
    return { maxX: 1, maxY: 1, minX: -1, minY: -1 };
  }
  const lo = Math.min(startAngle, endAngle);
  const hi = Math.max(startAngle, endAngle);
  const points = [
    { x: 0, y: 0 },
    polarToCartesian(lo, 1),
    polarToCartesian(hi, 1)
  ];
  const firstCardinal = Math.ceil(lo / 90) * 90;
  for (let a = firstCardinal; a <= hi; a += 90) {
    points.push(polarToCartesian(a, 1));
  }
  return {
    maxX: Math.max(...points.map((p) => p.x)),
    maxY: Math.max(...points.map((p) => p.y)),
    minX: Math.min(...points.map((p) => p.x)),
    minY: Math.min(...points.map((p) => p.y))
  };
}
function radialArcPath(innerRadius, outerRadius, startAngle, endAngle) {
  const span = endAngle - startAngle;
  if (Math.abs(span) < 1e-6 || outerRadius <= innerRadius) {
    return "";
  }
  if (Math.abs(span) >= 359.999) {
    const ring = (r, direction) => {
      const a = polarToCartesian(startAngle, r);
      const b = polarToCartesian(startAngle + 180, r);
      return `M${a.x},${a.y}A${r},${r} 0 1 ${direction} ${b.x},${b.y}A${r},${r} 0 1 ${direction} ${a.x},${a.y}Z`;
    };
    return innerRadius > 0 ? `${ring(outerRadius, 1)}${ring(innerRadius, 0)}` : ring(outerRadius, 1);
  }
  const large = Math.abs(span) > 180 ? 1 : 0;
  const sweep = span > 0 ? 1 : 0;
  const o0 = polarToCartesian(startAngle, outerRadius);
  const o1 = polarToCartesian(endAngle, outerRadius);
  if (innerRadius <= 0) {
    return `M0,0L${o0.x},${o0.y}A${outerRadius},${outerRadius} 0 ${large} ${sweep} ${o1.x},${o1.y}Z`;
  }
  const i1 = polarToCartesian(endAngle, innerRadius);
  const i0 = polarToCartesian(startAngle, innerRadius);
  return `M${o0.x},${o0.y}A${outerRadius},${outerRadius} 0 ${large} ${sweep} ${o1.x},${o1.y}L${i1.x},${i1.y}A${innerRadius},${innerRadius} 0 ${large} ${1 - sweep} ${i0.x},${i0.y}Z`;
}
function radialWedgePath(radius, startAngle, endAngle) {
  return radialArcPath(0, radius, startAngle, endAngle);
}
function radialStrokePath(radius, startAngle, endAngle) {
  const span = endAngle - startAngle;
  if (Math.abs(span) < 1e-6 || radius <= 0) {
    return "";
  }
  if (Math.abs(span) >= 359.999) {
    const a = polarToCartesian(startAngle, radius);
    const b = polarToCartesian(startAngle + 180, radius);
    return `M${a.x},${a.y}A${radius},${radius} 0 1 1 ${b.x},${b.y}A${radius},${radius} 0 1 1 ${a.x},${a.y}`;
  }
  const p0 = polarToCartesian(startAngle, radius);
  const p1 = polarToCartesian(endAngle, radius);
  return `M${p0.x},${p0.y}A${radius},${radius} 0 ${Math.abs(span) > 180 ? 1 : 0} ${span > 0 ? 1 : 0} ${p1.x},${p1.y}`;
}
function createRadialScale({
  minValue = 0,
  maxValue,
  innerRadius,
  outerRadius
}) {
  const hi = maxValue > minValue ? maxValue : minValue + 1;
  const scale = scaleRadial().domain([minValue, hi]).range([innerRadius, outerRadius]).clamp(true);
  return (value) => scale(value) ?? innerRadius;
}
function niceDomain(lo, hi, nice = true) {
  const a = Number.isFinite(lo) ? lo : 0;
  let b = Number.isFinite(hi) ? hi : 1;
  if (b <= a) {
    b = a + 1;
  }
  if (!nice) {
    return [a, b];
  }
  return scaleLinear().domain([a, b]).nice(5).domain();
}
function domainTicks(lo, hi, count) {
  return scaleLinear().domain([lo, hi]).ticks(count);
}
export {
  DEG,
  arcBoundingBox,
  cartesianToAngle,
  createRadialScale,
  domainTicks,
  niceDomain,
  normalizeAngleFrom,
  polarToCartesian,
  radialArcPath,
  radialNumberAt,
  radialStrokePath,
  radialWedgePath
};
