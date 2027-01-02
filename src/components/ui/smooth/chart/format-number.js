"use client";
import * as React from "react";
import { useChartLocale } from "./chart-format";
const warned = /* @__PURE__ */ new Set();
function warnOnceInDevelopment(key, message) {
  if (process.env.NODE_ENV === "production" || warned.has(key)) {
    return;
  }
  warned.add(key);
  console.warn(message);
}
const NARROW_NO_BREAK_SPACE = "\u202F";
const MINUS = "\u2212";
const DURATION_STEPS = [
  { seconds: 1e-3, unit: "millisecond" },
  { seconds: 1, unit: "second" },
  { seconds: 60, unit: "minute" },
  { seconds: 3600, unit: "hour" },
  { seconds: 86400, unit: "day" }
];
const BYTE_STEPS = [
  "byte",
  "kilobyte",
  "megabyte",
  "gigabyte",
  "terabyte",
  "petabyte"
];
function secondsPerUnit(unit) {
  return DURATION_STEPS.find((step) => step.unit === unit)?.seconds ?? 1;
}
function pickDuration(value, unit) {
  const seconds = value * secondsPerUnit(unit);
  const magnitude = Math.abs(seconds);
  let chosen = DURATION_STEPS[0];
  for (const step of DURATION_STEPS) {
    if (magnitude >= step.seconds) {
      chosen = step;
    }
  }
  if (magnitude === 0) {
    chosen = DURATION_STEPS.find((step) => step.unit === unit) ?? DURATION_STEPS[1];
  }
  return { amount: seconds / chosen.seconds, unit: chosen.unit };
}
function pickBytes(value) {
  let index = 0;
  let amount = Math.abs(value);
  while (amount >= 1e3 && index < BYTE_STEPS.length - 1) {
    amount /= 1e3;
    index += 1;
  }
  return { amount: value < 0 ? -amount : amount, unit: BYTE_STEPS[index] };
}
function defaultCurrencyDigits(locale, currency) {
  const resolved = new Intl.NumberFormat(locale, {
    currency,
    style: "currency"
  }).resolvedOptions();
  return {
    max: resolved.maximumFractionDigits ?? 2,
    min: resolved.minimumFractionDigits ?? 2
  };
}
function fractionOptions(options, defaults) {
  const max = options.maximumFractionDigits ?? Math.max(defaults.max, options.minimumFractionDigits ?? 0);
  const min = Math.min(options.minimumFractionDigits ?? defaults.min, max);
  return { maximumFractionDigits: max, minimumFractionDigits: min };
}
function formatNumberParts(value, options = {}, locale = "en-US") {
  const style = options.style ?? "number";
  const common = {
    // "always" is newer than the lib typings: es-ES leaves four-digit numbers ungrouped by default.
    ...{ useGrouping: "always" },
    signDisplay: options.signDisplay ?? "auto",
    ...options.compact ? { compactDisplay: "short", notation: "compact" } : null
  };
  let amount = value;
  let intl;
  let suffix;
  if (style === "currency") {
    if (options.currency) {
      intl = {
        ...common,
        currency: options.currency,
        style: "currency",
        ...fractionOptions(
          options,
          defaultCurrencyDigits(locale, options.currency)
        )
      };
      if (options.compact && options.maximumFractionDigits === void 0) {
        intl = { ...intl, maximumFractionDigits: 1, minimumFractionDigits: 0 };
      }
    } else {
      warnOnceInDevelopment(
        "format-number-currency",
        'formatNumber: style "currency" needs a `currency` code such as "EUR"; the value is shown as a plain number.'
      );
      intl = { ...common, ...fractionOptions(options, { max: 2, min: 0 }) };
    }
  } else if (style === "percent") {
    intl = {
      ...common,
      style: "unit",
      unit: "percent",
      ...fractionOptions(options, { max: 1, min: 0 })
    };
  } else if (style === "duration" || style === "bytes") {
    const scaled = style === "duration" ? pickDuration(value, options.unit) : pickBytes(value);
    ({ amount } = scaled);
    intl = {
      ...common,
      style: "unit",
      unit: scaled.unit,
      unitDisplay: "short",
      ...fractionOptions(options, { max: 1, min: 0 })
    };
  } else {
    suffix = options.unit;
    intl = {
      ...common,
      ...fractionOptions(options, { max: options.compact ? 1 : 2, min: 0 })
    };
  }
  const parts = new Intl.NumberFormat(locale, intl).formatToParts(amount).map(
    (part) => part.type === "minusSign" ? { type: "minusSign", value: MINUS } : { type: part.type, value: part.value }
  );
  if (suffix) {
    parts.push(
      { type: "literal", value: NARROW_NO_BREAK_SPACE },
      { type: "unit", value: suffix }
    );
  }
  return parts;
}
function formatNumber(value, options = {}, locale = "en-US") {
  return formatNumberParts(value, options, locale).map((part) => part.value).join("");
}
function useFormatNumber(defaults, localeProp) {
  const locale = useChartLocale(localeProp);
  const key = JSON.stringify(defaults ?? null);
  return React.useMemo(() => {
    const base = key === "null" ? {} : JSON.parse(key);
    return (value, options) => formatNumber(value, { ...base, ...options }, locale);
  }, [key, locale]);
}
export {
  formatNumber,
  formatNumberParts,
  useFormatNumber
};
