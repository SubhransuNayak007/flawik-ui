import React from "react";
"use client";
import { useEffect, useRef } from "react";
import { FLAT_LINE, speechTrace, syntheticSpeech } from "./speech";
const FPS = 30;
const SAMPLES = 512;
function SpeechCue({ reducedMotion }) {
  const path = useRef(null);
  useEffect(() => {
    if (reducedMotion) {
      path.current?.setAttribute("d", FLAT_LINE);
      return;
    }
    const samples = new Float32Array(SAMPLES);
    const start = performance.now();
    let frame = 0;
    let last = Number.NEGATIVE_INFINITY;
    const tick = (now) => {
      if (now - last >= 1e3 / FPS) {
        last = now;
        syntheticSpeech(samples, (now - start) / 1e3);
        path.current?.setAttribute("d", speechTrace(samples));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion]);
  return <span className="sui-agent-orb-cue sui-agent-orb-cue-wave">
      <svg aria-hidden="true" focusable="false" viewBox="0 0 52 26">
        <path
    d={FLAT_LINE}
    fill="none"
    ref={path}
    stroke="currentColor"
    strokeLinecap="round"
    strokeWidth="1.65"
  />
      </svg>
    </span>;
}
export {
  SpeechCue
};
