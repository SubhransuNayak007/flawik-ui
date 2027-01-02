import React from "react";
"use client";
import RippleMark from "./smooth/ripple-mark";
function RippleMarkDemo() {
  return <RippleMark
    label="Ribbon"
    path="M48 4 Q80 4 96 48 Q74 96 52 96 L4 48 Z M50 30 L30 52 L50 73 L70 52 Z"
  />;
}
export {
  RippleMarkDemo as default
};
