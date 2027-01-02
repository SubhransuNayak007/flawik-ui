import React from "react";
"use client";
import ShaderRevealTransition from "./smooth/shader-reveal-transition";
import { useState } from "react";
import { DemoOptionSelect } from "./smooth-examples/demo-options";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const VARIANTS = [
  { label: "Noise", value: "noise" },
  { label: "Zoom", value: "zoom" },
  { label: "Circle", value: "circle" },
  { label: "Wipe", value: "wipe" },
  { label: "Luma", value: "luma" },
  { label: "Planetary", value: "planetary" },
  { label: "Stripes", value: "stripes" },
  { label: "Push", value: "push" }
];
const ShaderRevealTransitionDemo = () => {
  const [variant, setVariant] = useState("noise");
  return <TransitionDemoFrame
    artwork={["goldenMeadow", "mossWaterfall"]}
    renderTransition={({ children, className, transitionKey }) => <ShaderRevealTransition
      className={className}
      transitionKey={transitionKey}
      variant={variant}
    >
          {children}
        </ShaderRevealTransition>}
    toolbar={<DemoOptionSelect
      label="Effect"
      onValueChange={(selectedValue) => {
        const next = VARIANTS.find(({ value }) => value === selectedValue);
        if (next) {
          setVariant(next.value);
        }
      }}
      options={VARIANTS}
      value={variant}
    />}
  />;
};
var stdin_default = ShaderRevealTransitionDemo;
export {
  stdin_default as default
};
