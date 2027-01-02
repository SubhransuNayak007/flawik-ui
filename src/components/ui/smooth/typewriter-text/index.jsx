import React from "react";
import { useEffect, useRef, useState } from "react";
function useReducedMotion() {
  const [shouldReduceMotion, setShouldReduceMotion] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setShouldReduceMotion(mediaQuery.matches);
    const handleChange = (e) => {
      setShouldReduceMotion(e.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);
  return shouldReduceMotion;
}
const LOOP_RESTART_DELAY_MS = 1e3;
const TypewriterText = ({
  children,
  speed = 50,
  loop = false,
  className = ""
}) => {
  const [displayed, setDisplayed] = useState("");
  const index = useRef(0);
  const timeout = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayed(children);
      return;
    }
    setDisplayed("");
    index.current = 0;
    function type() {
      setDisplayed(children.slice(0, index.current + 1));
      if (index.current < children.length - 1) {
        index.current++;
        timeout.current = setTimeout(type, speed);
      } else if (loop) {
        timeout.current = setTimeout(() => {
          setDisplayed("");
          index.current = 0;
          type();
        }, LOOP_RESTART_DELAY_MS);
      }
    }
    type();
    return () => {
      if (timeout.current) {
        clearTimeout(timeout.current);
      }
    };
  }, [children, speed, loop, shouldReduceMotion]);
  return <span className={className}>
      <span className="sr-only select-none">{children}</span>
      <span aria-hidden="true">{displayed}</span>
    </span>;
};
var stdin_default = TypewriterText;
export {
  stdin_default as default
};
