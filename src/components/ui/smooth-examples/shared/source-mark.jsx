import React from "react";
"use client";
import { Globe } from "lucide-react";
import { useState } from "react";
const MARKS = {
  "canva.com": "/brand/source-marks/canva.png",
  "duolingo.com": "/brand/source-marks/duolingo.png",
  "linear.app": "/images/arch/vase.jpg",
  "ramp.com": "/brand/source-marks/ramp.png",
  "strava.com": "/brand/source-marks/strava.png"
};
function SourceMark({ domain }) {
  const [failedSrc, setFailedSrc] = useState();
  const src = MARKS[domain];
  if (failedSrc === src) {
    return <Globe aria-hidden="true" className="size-full p-0.5" />;
  }
  return <img
    alt=""
    className="size-full object-cover"
    draggable={false}
    height={32}
    onError={() => setFailedSrc(src)}
    src={src}
    width={32}
  />;
}
export {
  SourceMark
};
