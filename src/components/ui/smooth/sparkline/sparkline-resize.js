"use client";
import { useLayoutEffect, useState } from "react";
let observer = null;
const listeners = /* @__PURE__ */ new Map();
function shared() {
  if (typeof ResizeObserver === "undefined") {
    return null;
  }
  if (!observer) {
    observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        listeners.get(entry.target)?.(entry.contentRect.width);
      }
    });
  }
  return observer;
}
const SPARKLINE_FALLBACK_WIDTH = 120;
function useSparklineWidth(ref, fixed) {
  const [width, setWidth] = useState(fixed ?? SPARKLINE_FALLBACK_WIDTH);
  useLayoutEffect(() => {
    if (fixed !== void 0) {
      return;
    }
    const node = ref.current;
    if (!node) {
      return;
    }
    const read = (w) => setWidth((prev) => w > 0 && Math.abs(prev - w) >= 0.5 ? w : prev);
    read(node.getBoundingClientRect().width);
    const ro = shared();
    if (!ro) {
      return;
    }
    listeners.set(node, read);
    ro.observe(node);
    return () => {
      ro.unobserve(node);
      listeners.delete(node);
    };
  }, [ref, fixed]);
  return fixed ?? width;
}
export {
  SPARKLINE_FALLBACK_WIDTH,
  useSparklineWidth
};
