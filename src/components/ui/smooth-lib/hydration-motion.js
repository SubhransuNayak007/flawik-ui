"use client";
import { useSyncExternalStore } from "react";
const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (notify) => {
  const preference = window.matchMedia(QUERY);
  preference.addEventListener("change", notify);
  return () => preference.removeEventListener("change", notify);
};
const readPreference = () => window.matchMedia(QUERY).matches;
const renderStaticMarkup = () => true;
const useHydrationSafeReducedMotion = () => useSyncExternalStore(subscribe, readPreference, renderStaticMarkup);
export {
  useHydrationSafeReducedMotion
};
