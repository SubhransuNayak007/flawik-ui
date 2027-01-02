"use client";
import { useCallback } from "react";
function ganttLocaleWeekStart(locale) {
  try {
    const intlLocale = new Intl.Locale(locale);
    const firstDay = typeof intlLocale.getWeekInfo === "function" ? intlLocale.getWeekInfo().firstDay : intlLocale.weekInfo?.firstDay;
    if (typeof firstDay === "number" && firstDay >= 1 && firstDay <= 7) {
      return firstDay % 7;
    }
  } catch {
  }
  return 0;
}
function assignRef(ref, value) {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}
function useMergedRefs(a, b) {
  return useCallback(
    (node) => {
      assignRef(a, node);
      assignRef(b, node);
    },
    [a, b]
  );
}
export {
  ganttLocaleWeekStart,
  useMergedRefs
};
