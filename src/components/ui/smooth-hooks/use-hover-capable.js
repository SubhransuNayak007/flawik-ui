"use client";
import { useEffect, useState } from "react";
const HOVER_CAPABLE_QUERY = "(hover: hover) and (pointer: fine)";
const useHoverCapable = (enabled = true) => {
  const [isHoverCapable, setIsHoverCapable] = useState(false);
  useEffect(() => {
    if (!enabled || typeof window === "undefined" || !window.matchMedia) {
      setIsHoverCapable(false);
      return;
    }
    const mediaQuery = window.matchMedia(HOVER_CAPABLE_QUERY);
    setIsHoverCapable(mediaQuery.matches);
    const handleChange = (event) => {
      setIsHoverCapable(event.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [enabled]);
  return isHoverCapable;
};
export {
  useHoverCapable
};
