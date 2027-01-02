import React from "react";
"use client";
import { useEffect, useRef, useState } from "react";
const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=<>?".split(
  ""
);
function scrambleText(original) {
  return original.split("").map(
    (char) => char === " " ? " " : CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)]
  ).join("");
}
const ScrambleHover = ({
  children,
  duration = 600,
  speed = 30,
  className = ""
}) => {
  const [display, setDisplay] = useState(children);
  const [shouldReduceMotion, setShouldReduceMotion] = useState(false);
  const [isHoverDevice, setIsHoverDevice] = useState(false);
  const timeoutRef = useRef(null);
  const intervalRef = useRef(null);
  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    setShouldReduceMotion(motionQuery.matches);
    setIsHoverDevice(hoverQuery.matches);
    const handleMotionChange = (e) => {
      setShouldReduceMotion(e.matches);
    };
    const handleHoverChange = (e) => {
      setIsHoverDevice(e.matches);
    };
    motionQuery.addEventListener("change", handleMotionChange);
    hoverQuery.addEventListener("change", handleHoverChange);
    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      hoverQuery.removeEventListener("change", handleHoverChange);
    };
  }, []);
  const handleMouseEnter = () => {
    if (shouldReduceMotion || !isHoverDevice) {
      return;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    intervalRef.current = setInterval(() => {
      setDisplay(() => scrambleText(children));
    }, speed);
    timeoutRef.current = setTimeout(() => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setDisplay(children);
    }, duration);
  };
  const handleMouseLeave = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setDisplay(children);
  };
  return <button
    className={className}
    onBlur={handleMouseLeave}
    onFocus={isHoverDevice ? handleMouseEnter : void 0}
    onMouseEnter={isHoverDevice ? handleMouseEnter : void 0}
    onMouseLeave={handleMouseLeave}
    style={{
      background: "none",
      border: "none",
      color: "inherit",
      cursor: "pointer",
      display: "inline-block",
      font: "inherit",
      padding: 0,
      textAlign: "inherit"
    }}
    type="button"
  >
      {display}
    </button>;
};
var stdin_default = ScrambleHover;
export {
  stdin_default as default
};
