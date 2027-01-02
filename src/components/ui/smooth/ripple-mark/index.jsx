import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef } from "react";
function reveal(svg) {
  const drop = svg.querySelector("ellipse");
  const rings = svg.querySelectorAll("circle");
  const lens = svg.querySelector("feDisplacementMap");
  const mark = svg.querySelector("path");
  const glass = svg.querySelector("g");
  if (!(drop && mark && glass && lens)) {
    return;
  }
  const start = performance.now();
  let frame = 0;
  function step(now) {
    if (!(drop && mark && glass && lens)) {
      return;
    }
    const t = Math.min(1, (now - start) / 990);
    const fall = Math.min(1, t / 0.33), splash = Math.max(0, (t - 0.33) / 0.67);
    drop.setAttribute("cy", String(-60 + 110 * fall ** 2));
    drop.setAttribute("rx", String(5 + 35 * splash));
    drop.setAttribute("ry", String(7 + 4 * fall - 9 * splash));
    drop.style.opacity = String(1 - Math.min(1, 7 * splash));
    rings.forEach((ring, i) => {
      const u = Math.max(0, (splash - i * 0.1) * 1.3);
      ring.setAttribute("r", String(108 * (1 - (1 - Math.min(1, u)) ** 2)));
      ring.style.opacity = String(Math.max(0, 1 - u) * 0.6);
    });
    glass.style.opacity = String(Math.min(1, splash * 6, 4 * (1 - splash)));
    mark.style.opacity = String(Math.max(0, Math.min(1, splash * 3 - 1.6)));
    lens.setAttribute("scale", String(145 * (1 - splash) ** 3));
    if (t < 1) {
      frame = requestAnimationFrame(step);
    }
  }
  frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}
function RippleMark({
  path,
  label,
  className,
  onClick,
  ...props
}) {
  const reduced = useReducedMotion(), svg = useRef(null), id = useId(), stop = useRef(void 0);
  useEffect(() => {
    const el = svg.current;
    if (!el || reduced) {
      return;
    }
    stop.current = reveal(el);
    return () => stop.current?.();
  }, [reduced]);
  return <button
    {...props}
    type="button"
    className={cn(
      "focus-ring grid aspect-[1.8] w-full max-w-2xl cursor-pointer place-items-center overflow-hidden rounded-2xl bg-muted text-foreground outline-none disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    aria-label={`Replay ${label}`}
    onClick={(e) => {
      onClick?.(e);
      if (!e.defaultPrevented && svg.current && !reduced) {
        stop.current?.();
        stop.current = reveal(svg.current);
      }
    }}
  >
      <svg
    aria-hidden="true"
    ref={svg}
    className="w-[26%] overflow-visible"
    viewBox="0 0 100 100"
  >
        <defs>
          <linearGradient id={`${id}g`} x2=".35" y2="1">
            <stop stopColor="var(--color-on-brand)" />
            <stop offset=".37" stopColor="currentColor" stopOpacity=".4" />
            <stop offset=".54" stopColor="var(--color-on-brand)" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".5" />
          </linearGradient>
          <filter id={id} x="-100%" y="-100%" width="300%" height="300%">
            <feTurbulence
    type="fractalNoise"
    baseFrequency=".025"
    numOctaves="2"
    result="wave"
  />
            <feDisplacementMap
    in="SourceGraphic"
    in2="wave"
    scale="0"
    xChannelSelector="R"
    yChannelSelector="G"
  />
          </filter>
        </defs>
        <path d={path} fillRule="evenodd" fill="currentColor" />
        <g opacity="0" filter={`url(#${id})`}>
          <path
    d={path}
    fillRule="evenodd"
    fill={`url(#${id}g)`}
    stroke="var(--color-on-brand)"
    strokeWidth=".8"
  />
        </g>
        {[0, 1, 2].map((n) => <circle
    key={n}
    cx="50"
    cy="50"
    r="0"
    fill="none"
    stroke={`url(#${id}g)`}
    strokeWidth={2 - n * 0.5}
  />)}
        <ellipse
    opacity="0"
    cx="50"
    cy="50"
    rx="6"
    ry="9"
    fill={`url(#${id}g)`}
  />
      </svg>
    </button>;
}
export {
  RippleMark as default
};
