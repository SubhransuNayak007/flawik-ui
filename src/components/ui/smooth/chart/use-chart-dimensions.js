"use client";
import * as React from "react";
const FALLBACK_CHART_SIZE = { height: 300, width: 600 };
function useChartDimensions(ref, options = {}) {
  const { height, aspectRatio } = options;
  const fallback = React.useMemo(() => {
    const { width } = FALLBACK_CHART_SIZE;
    if (height !== void 0) {
      return { height, width };
    }
    if (aspectRatio && aspectRatio > 0) {
      return { height: Math.round(width / aspectRatio), width };
    }
    return { ...FALLBACK_CHART_SIZE };
  }, [height, aspectRatio]);
  const [size, setSize] = React.useState(fallback);
  React.useLayoutEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }
    const read = () => {
      const rect = node.getBoundingClientRect();
      const width = rect.width > 0 ? rect.width : fallback.width;
      let measured = height ?? fallback.height;
      if (height === void 0) {
        if (rect.height > 0) {
          measured = rect.height;
        } else if (aspectRatio && aspectRatio > 0) {
          measured = width / aspectRatio;
        }
      }
      setSize(
        (prev) => Math.abs(prev.width - width) < 0.5 && Math.abs(prev.height - measured) < 0.5 ? prev : { height: measured, width }
      );
    };
    read();
    if (typeof ResizeObserver === "undefined") {
      return;
    }
    const observer = new ResizeObserver(read);
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, height, aspectRatio, fallback]);
  return size;
}
function parseAspectRatio(value) {
  if (value === void 0) {
    return;
  }
  if (typeof value === "number") {
    return value > 0 ? value : void 0;
  }
  const [w, h] = value.split("/").map((part) => Number.parseFloat(part.trim()));
  if (Number.isFinite(w) && Number.isFinite(h) && h > 0) {
    return w / h;
  }
  if (Number.isFinite(w) && w > 0 && h === void 0) {
    return w;
  }
}
export {
  FALLBACK_CHART_SIZE,
  parseAspectRatio,
  useChartDimensions
};
