import React from "react";
"use client";
const fullCanvas = true;
import ContourNav from "./smooth/contour-nav";
const items = [
  "Text",
  "Background",
  "Border",
  "Icon",
  "Usage",
  "Guidelines",
  "Contrast",
  "Tokens"
].map((label) => ({ label, value: label.toLowerCase() }));
function ContourNavDemo() {
  return <div className="grid min-h-[var(--demo-stage-height,18rem)] w-full place-items-center p-4">
      <ContourNav
    className="w-40 in-[#poster-root]:[&_li>button]:min-h-8"
    defaultCurrent="text"
    items={items}
  />
    </div>;
}
export {
  ContourNavDemo as default,
  fullCanvas
};
