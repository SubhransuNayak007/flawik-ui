"use client";
import { createContext, use } from "react";
const SplitRevealContext = createContext(null);
const SplitRevealInternalContext = createContext(
  null
);
function useSplitReveal() {
  const context = use(SplitRevealContext);
  if (!context) {
    throw new Error("SplitReveal primitives must be used within <SplitReveal>.");
  }
  return context;
}
function useSplitRevealInternal() {
  const context = use(SplitRevealInternalContext);
  if (!context) {
    throw new Error("SplitReveal.Task and SplitReveal.Images must be used within <SplitReveal>.");
  }
  return context;
}
export {
  SplitRevealContext,
  SplitRevealInternalContext,
  useSplitReveal,
  useSplitRevealInternal
};
