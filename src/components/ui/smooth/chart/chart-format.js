"use client";
import * as React from "react";
import { formatNumber } from "./format-number";
const DEFAULT_DATE = {
  day: "numeric",
  month: "short"
};
const LONG_DATE = {
  day: "numeric",
  month: "short",
  year: "numeric"
};
const COMPACT_FROM = 1e3;
function asDate(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? void 0 : value;
  }
}
function createChartFormatters(locale, props = {}) {
  const { valueFormat, formatValue, xFormat, formatX } = props;
  const value = formatValue ?? ((n) => formatNumber(n, valueFormat, locale));
  const tick = formatValue ?? ((n) => formatNumber(
    n,
    {
      maximumFractionDigits: 1,
      ...valueFormat,
      // Ticks are round numbers, so two compact decimals only show when a
      // narrow range needs them: 47.5K and 48K instead of 48K twice.
      ...Math.abs(n) >= COMPACT_FROM ? { maximumFractionDigits: 2, minimumFractionDigits: 0 } : null,
      compact: true
    },
    locale
  ));
  const dateShort = new Intl.DateTimeFormat(locale, xFormat ?? DEFAULT_DATE);
  const dateLong = new Intl.DateTimeFormat(locale, xFormat ?? LONG_DATE);
  const x = formatX ?? ((v) => {
    const date = asDate(v);
    if (date) {
      return dateShort.format(date);
    }
    if (typeof v === "number") {
      return formatNumber(v, {}, locale);
    }
    return String(v);
  });
  const xLong = formatX ?? ((v) => {
    const date = asDate(v);
    if (date) {
      return dateLong.format(date);
    }
    return x(v);
  });
  return { locale, tick, value, x, xLong };
}
const SERVER_LOCALE = "en-US";
const subscribeLocale = (onChange) => {
  if (typeof window === "undefined") {
    return () => void 0;
  }
  window.addEventListener("languagechange", onChange);
  return () => window.removeEventListener("languagechange", onChange);
};
const browserLocale = () => typeof navigator === "undefined" ? SERVER_LOCALE : navigator.language ?? SERVER_LOCALE;
const serverLocale = () => SERVER_LOCALE;
function useChartLocale(locale) {
  const detected = React.useSyncExternalStore(
    subscribeLocale,
    browserLocale,
    serverLocale
  );
  return locale ?? detected;
}
function useChartFormat(props = {}) {
  const { valueFormat, formatValue, xFormat, formatX } = props;
  const locale = useChartLocale(props.locale);
  const valueKey = JSON.stringify(valueFormat ?? null);
  const xKey = JSON.stringify(xFormat ?? null);
  return React.useMemo(
    () => createChartFormatters(locale, {
      formatValue,
      formatX,
      valueFormat: valueKey === "null" ? void 0 : JSON.parse(valueKey),
      xFormat: xKey === "null" ? void 0 : JSON.parse(xKey)
    }),
    [locale, valueKey, xKey, formatValue, formatX]
  );
}
export {
  createChartFormatters,
  useChartFormat,
  useChartLocale
};
