import {
  ditherPath
} from "../chart-dither-pattern";
function capRadius(cap, thickness, length) {
  let raw = Math.max(0, typeof cap === "number" ? cap : 0);
  if (cap === "round") {
    raw = thickness / 2;
  }
  return Math.max(0, Math.min(raw, thickness / 2, length));
}
function barPath(x, y, w, h, r, end, baseR = 0) {
  if (!(w > 0 && h > 0 && [x, y, w, h].every(Number.isFinite))) {
    return "";
  }
  const max = Math.min(w, h) / 2;
  const a = Math.min(r, max);
  const b = Math.min(baseR, max);
  let [tl, tr, br, bl] = [0, 0, 0, 0];
  if (end === "top") {
    [tl, tr, br, bl] = [a, a, b, b];
  }
  if (end === "bottom") {
    [tl, tr, br, bl] = [b, b, a, a];
  }
  if (end === "right") {
    [tl, tr, br, bl] = [b, a, a, b];
  }
  if (end === "left") {
    [tl, tr, br, bl] = [a, b, b, a];
  }
  const arc = (radius, tx, ty) => radius > 0 ? `A${radius},${radius} 0 0 1 ${tx},${ty}` : `L${tx},${ty}`;
  return [
    `M${x + tl},${y}`,
    `L${x + w - tr},${y}`,
    arc(tr, x + w, y + tr),
    `L${x + w},${y + h - br}`,
    arc(br, x + w - br, y + h),
    `L${x + bl},${y + h}`,
    arc(bl, x, y + h - bl),
    `L${x},${y + tl}`,
    arc(tl, x + tl, y),
    "Z"
  ].join(" ");
}
function groupSlot(options) {
  const count = Math.max(1, options.count);
  const gap = count > 1 ? Math.max(0, options.gap) : 0;
  const auto = Math.max(1, (options.bandWidth - gap * (count - 1)) / count);
  const thickness = options.fixedWidth !== void 0 && options.fixedWidth > 0 ? options.fixedWidth : auto;
  const total = thickness * count + gap * (count - 1);
  const slot = Math.min(count - 1, Math.max(0, options.slot));
  return { offset: -total / 2 + slot * (thickness + gap), thickness };
}
function autoStagger(count, durationSeconds) {
  if (count <= 1 || durationSeconds <= 0) {
    return 0;
  }
  return Math.min(0.06, durationSeconds * 0.5 / (count - 1));
}
function staggeredProgress(reveal, index, count, durationSeconds, stagger) {
  if (reveal >= 1 || durationSeconds <= 0) {
    return 1;
  }
  const own = Math.max(
    durationSeconds * 0.4,
    durationSeconds - stagger * Math.max(0, count - 1)
  );
  const elapsed = reveal * durationSeconds - index * stagger;
  return Math.min(1, Math.max(0, elapsed / own));
}
const CHAR_WIDTH = 6.6;
const LABEL_PADDING = 8;
const LABEL_HEIGHT = 16;
function fitValueLabel(text, thickness, length, wanted, barOrientation) {
  const textLength = text.length * CHAR_WIDTH + LABEL_PADDING;
  const width = barOrientation === "vertical" ? thickness : length;
  const height = barOrientation === "vertical" ? length : thickness;
  const fitsFlat = textLength <= width && LABEL_HEIGHT <= height;
  const fitsTurned = textLength <= height && LABEL_HEIGHT <= width;
  if (wanted === "horizontal") {
    return fitsFlat ? "horizontal" : null;
  }
  if (wanted === "vertical") {
    return fitsTurned ? "vertical" : null;
  }
  if (fitsFlat) {
    return "horizontal";
  }
  return fitsTurned ? "vertical" : null;
}
function barDitherPath(frame, ramp, extent) {
  const { x, y, width, height, valueEnd } = frame;
  if (width <= 0 || height <= 0) {
    return "";
  }
  const pitch = Math.max(1, ramp.cell);
  const block = pitch * ramp.matrix;
  const left = Math.floor(x / block) * block;
  const top = Math.floor(y / block) * block;
  const vertical = valueEnd === "top" || valueEnd === "bottom";
  const length = vertical ? height : width;
  const relative = Math.min(1, Math.max(0, ramp.relative));
  const span = Math.max(1, extent);
  const fromBase = (px, py) => {
    switch (valueEnd) {
      case "top":
        return y + height - py;
      case "bottom":
        return py - y;
      case "right":
        return px - x;
      default:
        return x + width - px;
    }
  };
  return ditherPath({
    cell: pitch,
    density: (px, py) => {
      if (px < x || px > x + width || py < y || py > y + height) {
        return 0;
      }
      const along = Math.max(0, fromBase(px, py));
      const absolute = along / span;
      const own = along / Math.max(1, length);
      const t = Math.min(
        1,
        Math.max(0, absolute + (own - absolute) * relative)
      );
      return ramp.from + (ramp.to - ramp.from) * t;
    },
    gamma: ramp.gamma,
    gap: ramp.gap,
    height: y + height - top,
    matrix: ramp.matrix,
    width: x + width - left,
    x: left,
    y: top
  }).d;
}
function toFiniteNumber(value) {
  if (value === null || value === void 0 || value === "") {
    return null;
  }
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : null;
}
export {
  autoStagger,
  barDitherPath,
  barPath,
  capRadius,
  fitValueLabel,
  groupSlot,
  staggeredProgress,
  toFiniteNumber
};
