import {
  chartColorVar,
  isChartColor
} from "../chart";
const IDENTITY_CAMERA = { k: 1, x: 0, y: 0 };
const SCALE_PREFIX = "color-mix(in oklab, var(--";
function resolveChoroplethColor(color, fallback = "chart-1") {
  if (isChartColor(color)) {
    return chartColorVar(color);
  }
  if (typeof color === "string" && color.startsWith(SCALE_PREFIX)) {
    return color;
  }
  return chartColorVar(fallback);
}
function featureKey(feature, index) {
  const id = feature.properties?.id ?? feature.id;
  return id === void 0 || id === null || id === "" ? `feature-${index}` : String(id);
}
function defaultFeatureName(feature, index) {
  const name = feature.properties?.name;
  if (typeof name === "string" && name) {
    return name;
  }
  return String(feature.properties?.id ?? feature.id ?? index + 1);
}
function defaultFeatureValue(feature) {
  const raw = feature.properties?.value;
  let n = Number.NaN;
  if (typeof raw === "number") {
    n = raw;
  } else if (typeof raw === "string" && raw.trim()) {
    n = Number(raw);
  }
  return Number.isFinite(n) ? n : null;
}
function keyboardOrder(centroids) {
  return centroids.map((c, i) => ({ i, x: c[0], y: c[1] })).sort((a, b) => {
    const fa = Number.isFinite(a.x) && Number.isFinite(a.y);
    const fb = Number.isFinite(b.x) && Number.isFinite(b.y);
    if (fa !== fb) {
      return fa ? -1 : 1;
    }
    if (!fa) {
      return a.i - b.i;
    }
    if (Math.abs(a.x - b.x) > 0.5) {
      return a.x - b.x;
    }
    if (Math.abs(a.y - b.y) > 0.5) {
      return a.y - b.y;
    }
    return a.i - b.i;
  }).map((d) => d.i);
}
function largestPart(feature, path) {
  const { geometry } = feature;
  if (geometry?.type !== "MultiPolygon") {
    return feature;
  }
  let best = feature;
  let bestArea = -1;
  for (const coordinates of geometry.coordinates) {
    const part = { coordinates, type: "Polygon" };
    const area = path.area(part);
    if (area > bestArea) {
      bestArea = area;
      best = part;
    }
  }
  return best;
}
function cameraForBounds(bounds, width, height, maxZoom, padding = 0.85) {
  const [[x0, y0], [x1, y1]] = bounds;
  const dx = Math.max(1e-6, x1 - x0);
  const dy = Math.max(1e-6, y1 - y0);
  const k = Math.max(
    1,
    Math.min(maxZoom, padding / Math.max(dx / width, dy / height))
  );
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  return { k, x: width / 2 - k * cx, y: height / 2 - k * cy };
}
function cameraForPoint(point, width, height, k) {
  return { k, x: width / 2 - k * point[0], y: height / 2 - k * point[1] };
}
function zoomCameraAround(camera, factor, center, min, max) {
  const k = Math.min(max, Math.max(min, camera.k * factor));
  const ratio = k / camera.k;
  return {
    k,
    x: center[0] - (center[0] - camera.x) * ratio,
    y: center[1] - (center[1] - camera.y) * ratio
  };
}
function cameraFromMatrix(matrix) {
  if (!matrix) {
    return IDENTITY_CAMERA;
  }
  return {
    k: matrix.scaleX ?? matrix.scaleY ?? 1,
    x: matrix.translateX ?? 0,
    y: matrix.translateY ?? 0
  };
}
function sameCamera(a, b) {
  return Math.abs(a.k - b.k) < 1e-3 && Math.abs(a.x - b.x) < 0.5 && Math.abs(a.y - b.y) < 0.5;
}
function lerpCamera(a, b, t) {
  const k = a.k * (b.k / a.k) ** t;
  const s = a.k === b.k ? t : (k - a.k) / (b.k - a.k);
  return { k, x: a.x + (b.x - a.x) * s, y: a.y + (b.y - a.y) * s };
}
function circlesPath(dots, r) {
  if (r <= 0) {
    return "";
  }
  const d = 2 * r;
  let out = "";
  for (const [x, y] of dots) {
    out += `M${x - r},${y}a${r},${r} 0 1,0 ${d},0a${r},${r} 0 1,0 ${-d},0`;
  }
  return out;
}
function edgeFadeFactor(x, y, width, height, fade) {
  if (fade <= 0) {
    return 1;
  }
  const fx = Math.min(x, width - x) / (width * fade);
  const fy = Math.min(y, height - y) / (height * fade);
  return Math.max(0, Math.min(1, fx, fy));
}
export {
  IDENTITY_CAMERA,
  cameraForBounds,
  cameraForPoint,
  cameraFromMatrix,
  circlesPath,
  defaultFeatureName,
  defaultFeatureValue,
  edgeFadeFactor,
  featureKey,
  keyboardOrder,
  largestPart,
  lerpCamera,
  resolveChoroplethColor,
  sameCamera,
  zoomCameraAround
};
