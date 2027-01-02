"use client";
import {
  chartColorVar
} from "../chart";
const RGB_FUNCTION = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i;
function parseRgbFunction(value) {
  const match = RGB_FUNCTION.exec(value.trim());
  if (!match) {
    return;
  }
  return [
    Number(match[1]) / 255,
    Number(match[2]) / 255,
    Number(match[3]) / 255
  ];
}
let probeContext;
function colourCanvas() {
  if (probeContext !== void 0) {
    return probeContext;
  }
  try {
    probeContext = typeof OffscreenCanvas === "undefined" ? null : new OffscreenCanvas(1, 1).getContext("2d", {
      willReadFrequently: true
    });
  } catch {
    probeContext = null;
  }
  return probeContext;
}
function cssColorToRgb(css) {
  if (!css || css === "none" || css.startsWith("url(")) {
    return;
  }
  const direct = parseRgbFunction(css);
  if (direct) {
    return direct;
  }
  const ctx = colourCanvas();
  if (!ctx) {
    return;
  }
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = "transparent";
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return a > 0 ? [r / 255, g / 255, b / 255] : void 0;
}
const GREY = [0.5, 0.5, 0.5];
function resolveChartColors(element, colors) {
  if (!element || typeof document === "undefined" || typeof getComputedStyle !== "function") {
    return colors.map(() => GREY);
  }
  const probe = document.createElement("span");
  probe.style.display = "none";
  element.append(probe);
  const read = (color) => {
    probe.style.color = chartColorVar(color);
    return cssColorToRgb(getComputedStyle(probe).color);
  };
  const foreground = read("foreground") ?? GREY;
  const out = colors.map((color) => read(color) ?? foreground);
  probe.remove();
  return out;
}
function rgbToCanvas([r, g, b], alpha = 1) {
  const to = (v) => Math.min(1, Math.max(0, v)).toFixed(4);
  return `color(srgb ${to(r)} ${to(g)} ${to(b)} / ${Math.min(1, Math.max(0, alpha)).toFixed(3)})`;
}
function observeThemeChange(onChange) {
  if (typeof MutationObserver === "undefined" || typeof document === "undefined") {
    return () => void 0;
  }
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["class", "style", "data-theme"],
    attributes: true
  });
  return () => observer.disconnect();
}
export {
  cssColorToRgb,
  observeThemeChange,
  resolveChartColors,
  rgbToCanvas
};
