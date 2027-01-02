import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";
const FIT_FLOOR = 10;
const CSS_FLOOR = 12;
const DEFAULT_MAX = 30;
const VALUE_CQW = 22;
const MEASURE_SIZE = 100;
const LINE_HEIGHT = 1.15;
const SAFETY = 0.97;
const ROW_GAP = 2;
const VALUE_CLASS = "font-semibold text-foreground tabular-nums leading-[1.15]";
function chartCenterSide(radius, inset) {
  const pad = inset ?? Math.max(2, radius * 0.04);
  return Math.max(0, radius * Math.SQRT2 - pad * 2);
}
function ChartCenterStat({
  radius,
  value,
  compactValue,
  label,
  labelPosition = "below",
  adornment,
  fit = true,
  inset,
  minFontSize = FIT_FLOOR,
  maxFontSize = DEFAULT_MAX,
  className,
  valueClassName,
  labelClassName,
  children,
  style,
  ref,
  ...props
}) {
  const side = chartCenterSide(radius, inset);
  const boxRef = useRef(null);
  const setBox = useCallback(
    (node) => {
      boxRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref]
  );
  const labelRef = useRef(null);
  const adornmentRef = useRef(null);
  const fullRef = useRef(null);
  const compactRef = useRef(null);
  const [result, setResult] = useState(null);
  const hasCompact = compactValue !== void 0 && compactValue !== "" && compactValue !== value;
  const key = `${value ?? ""}\0${hasCompact ? compactValue : ""}`;
  const custom = children !== void 0 && children !== null;
  const active = fit && !custom && value !== void 0;
  const floor = Math.min(minFontSize, maxFontSize);
  const measure = useCallback(() => {
    const box = boxRef.current;
    const full = fullRef.current;
    if (!(active && box && full) || box.clientWidth <= 0) {
      return;
    }
    const scale = box.getBoundingClientRect().width / box.clientWidth || 1;
    const width = box.clientWidth;
    let reserved = 0;
    for (const row of [labelRef.current, adornmentRef.current]) {
      const height = row?.offsetHeight ?? 0;
      if (height > 0) {
        reserved += height + ROW_GAP;
      }
    }
    const cap = Math.max(
      floor,
      Math.min(
        maxFontSize,
        (box.clientHeight - reserved) / LINE_HEIGHT,
        Math.max(CSS_FLOOR, VALUE_CQW / 100 * width)
      )
    );
    const limit = width * SAFETY;
    const widthAt = (el, size) => {
      el.style.fontSize = `${size}px`;
      return el.getBoundingClientRect().width / scale;
    };
    const fitSize = (el) => {
      let size = cap;
      for (let step = 0; step < 3; step += 1) {
        const measured = widthAt(el, size);
        if (measured <= limit && (size >= cap || limit - measured < 1)) {
          break;
        }
        size = Math.min(cap, size * limit / Math.max(measured, 1e-3));
      }
      size = Math.floor(size * 4) / 4;
      while (size >= floor && widthAt(el, size) > limit) {
        size -= 0.25;
      }
      return size;
    };
    const fullSize = fitSize(full);
    let next;
    if (fullSize >= floor) {
      next = { compact: false, fontSize: fullSize, truncated: false };
    } else if (compactRef.current) {
      const compactEl = compactRef.current;
      const compactSize = fitSize(compactEl);
      if (compactSize >= floor) {
        next = { compact: true, fontSize: compactSize, truncated: false };
      } else {
        const compactShorter = widthAt(compactEl, floor) < widthAt(full, floor);
        next = { compact: compactShorter, fontSize: floor, truncated: true };
      }
    } else {
      next = { compact: false, fontSize: floor, truncated: true };
    }
    const fontSize = Math.floor(next.fontSize * 4) / 4;
    setResult(
      (prev) => prev && prev.key === key && prev.compact === next.compact && prev.truncated === next.truncated && prev.fontSize === fontSize ? prev : { ...next, fontSize, key }
    );
  }, [active, floor, maxFontSize, key]);
  useLayoutEffect(() => {
    measure();
  }, [measure, side, label, adornment, valueClassName, labelClassName]);
  useEffect(() => {
    if (!active) {
      return;
    }
    const box = boxRef.current;
    let alive = true;
    const run = () => {
      if (alive) {
        measure();
      }
    };
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(run);
    if (box && observer) {
      observer.observe(box);
    }
    const fonts = typeof document === "undefined" ? void 0 : document.fonts;
    fonts?.ready.then(run).catch(() => void 0);
    fonts?.addEventListener("loadingdone", run);
    return () => {
      alive = false;
      observer?.disconnect();
      fonts?.removeEventListener("loadingdone", run);
    };
  }, [active, measure]);
  const fitted = active && result?.key === key ? result : null;
  const shown = fitted?.compact && hasCompact ? compactValue : value;
  const shortened = Boolean(fitted && (fitted.compact || fitted.truncated));
  let fitMode;
  if (fitted?.truncated) {
    fitMode = "truncated";
  } else if (fitted) {
    fitMode = fitted.compact ? "compact" : "full";
  }
  const valueSize = fitted ? `${fitted.fontSize}px` : `clamp(${CSS_FLOOR}px, ${VALUE_CQW}cqw, ${maxFontSize}px)`;
  const labelNode = label === void 0 || label === null || label === "" ? null : <span
    ref={labelRef}
    data-slot="chart-center-stat-label"
    className={cn(
      "block @max-[32px]:hidden max-w-full shrink-0 truncate text-[clamp(0.625rem,9cqw,0.75rem)] text-muted-foreground leading-tight",
      labelClassName
    )}
  >
        {label}
      </span>;
  return <div
    data-slot="chart-center-stat"
    {...props}
    ref={setBox}
    className={cn(
      "@container relative flex shrink-0 flex-col items-center justify-center gap-0.5 text-center",
      !custom && "overflow-hidden",
      className
    )}
    style={{ height: side, width: side, ...style }}
  >
      {custom ? children : <>
          {adornment ? <span
    ref={adornmentRef}
    className="flex @max-[48px]:hidden shrink-0"
  >
              {adornment}
            </span> : null}
          {labelPosition === "above" ? labelNode : null}
          {value === void 0 ? null : <>
              <span
    aria-hidden="true"
    data-slot="chart-center-stat-value"
    data-fit={fitMode}
    title={shortened ? value : void 0}
    className={cn(
      VALUE_CLASS,
      // Below one legible line the value is left to the accessible text.
      "block @max-[12px]:hidden max-w-full shrink-0 truncate",
      valueClassName
    )}
    style={{ fontSize: valueSize }}
  >
                {shown}
              </span>
              <span className="sr-only">{value}</span>
            </>}
          {labelPosition === "below" ? labelNode : null}
          {active ? <>
              <span
    ref={fullRef}
    aria-hidden="true"
    className={cn(
      VALUE_CLASS,
      valueClassName,
      "pointer-events-none invisible absolute top-0 left-0 w-max max-w-none whitespace-nowrap"
    )}
    style={{ fontSize: MEASURE_SIZE }}
  >
                {value}
              </span>
              {hasCompact ? <span
    ref={compactRef}
    aria-hidden="true"
    className={cn(
      VALUE_CLASS,
      valueClassName,
      "pointer-events-none invisible absolute top-0 left-0 w-max max-w-none whitespace-nowrap"
    )}
    style={{ fontSize: MEASURE_SIZE }}
  >
                  {compactValue}
                </span> : null}
            </> : null}
        </>}
    </div>;
}
export {
  ChartCenterStat,
  chartCenterSide
};
