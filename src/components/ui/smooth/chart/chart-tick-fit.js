const AXIS_LABEL_FONT_SIZE = 12;
const DEFAULT_GAP = 8;
const NARROW = /* @__PURE__ */ new Set([".", ",", ":", ";", "'", "|", "!", "i", "j", "l", "/"]);
const SPACE = /* @__PURE__ */ new Set([" ", "\xA0", "\u202F", "\u2009"]);
const WIDE = /* @__PURE__ */ new Set(["m", "w", "M", "W", "%", "@"]);
const UPPER = /[A-Z]/;
const LOWER = /[a-z]/;
const DIGIT = /\d/;
function estimateLabelWidth(text, fontSize = AXIS_LABEL_FONT_SIZE) {
  let em = 0;
  for (const ch of text) {
    if (SPACE.has(ch)) {
      em += 0.3;
    } else if (NARROW.has(ch)) {
      em += 0.32;
    } else if (WIDE.has(ch)) {
      em += 0.86;
    } else if (DIGIT.test(ch)) {
      em += 0.62;
    } else if (UPPER.test(ch)) {
      em += 0.68;
    } else if (LOWER.test(ch)) {
      em += 0.56;
    } else {
      em += 0.64;
    }
  }
  return em * fontSize;
}
function place(tick, extent, fontSize, mode) {
  const w = estimateLabelWidth(tick.text, fontSize);
  if (mode === "clamp" && tick.pixel - w / 2 < 0) {
    return {
      ...tick,
      anchor: "start",
      left: tick.pixel,
      right: tick.pixel + w
    };
  }
  if (mode === "clamp" && tick.pixel + w / 2 > extent) {
    return { ...tick, anchor: "end", left: tick.pixel - w, right: tick.pixel };
  }
  return {
    ...tick,
    anchor: "middle",
    left: tick.pixel - w / 2,
    right: tick.pixel + w / 2
  };
}
function fitsX(spans, gap) {
  for (let i = 1; i < spans.length; i += 1) {
    const a = spans[i - 1];
    const b = spans[i];
    if (a && b && a.right + gap > b.left) {
      return false;
    }
  }
  return true;
}
function byStride(items, k, key, keepLast, fits) {
  const picked = items.filter((item, i) => {
    const n = key(item, i);
    return (n % k + k) % k === 0;
  });
  const last = items.at(-1);
  if (!keepLast || last === void 0 || picked.at(-1) === last) {
    return picked;
  }
  const withLast = [...picked, last];
  if (fits(withLast)) {
    return withLast;
  }
  const swapped = [...picked.slice(0, -1), last];
  return picked.length > 1 && fits(swapped) ? swapped : picked;
}
function fitXTicks(ticks, extent, options = {}) {
  const {
    anchor = "clamp",
    fontSize = AXIS_LABEL_FONT_SIZE,
    gap = DEFAULT_GAP,
    keepLast = true,
    strideKey
  } = options;
  const spans = [...ticks].sort((a, b) => a.pixel - b.pixel).map((tick) => place(tick, extent, fontSize, anchor));
  if (spans.length < 2) {
    return spans;
  }
  const key = strideKey ?? ((_, i) => i);
  const check = (picked) => fitsX(picked, gap);
  for (let k = 1; k <= spans.length; k += 1) {
    const picked = byStride(spans, k, key, keepLast && !strideKey, check);
    if (picked.length && check(picked)) {
      return picked;
    }
  }
  return spans.slice(0, 1);
}
function fitYTicks(ticks, options = {}) {
  const { fontSize = AXIS_LABEL_FONT_SIZE, gap = 4 } = options;
  const list = [...ticks];
  if (list.length < 2) {
    return list;
  }
  const minStep = fontSize + gap;
  const fits = (picked) => {
    for (let i = 1; i < picked.length; i += 1) {
      const a = picked[i - 1];
      const b = picked[i];
      if (a && b && Math.abs(a.pixel - b.pixel) < minStep) {
        return false;
      }
    }
    return true;
  };
  for (let k = 1; k <= list.length; k += 1) {
    const picked = list.filter((_, i) => i % k === 0);
    if (fits(picked)) {
      return picked;
    }
  }
  return list.slice(0, 1);
}
function balanceLabelLines(text, fontSize = AXIS_LABEL_FONT_SIZE) {
  const words = text.split(" ");
  if (words.length < 2) {
    return [text];
  }
  let best = [text];
  let bestWidth = Number.POSITIVE_INFINITY;
  for (let i = 1; i < words.length; i += 1) {
    const lines = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
    const width = Math.max(
      ...lines.map((line) => estimateLabelWidth(line, fontSize))
    );
    if (width < bestWidth) {
      best = lines;
      bestWidth = width;
    }
  }
  return best;
}
export {
  AXIS_LABEL_FONT_SIZE,
  balanceLabelLines,
  estimateLabelWidth,
  fitXTicks,
  fitYTicks
};
