import React from "react";
"use client";
import ShaderRevealNoiseTransition from "./smooth/shader-reveal-noise-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const ShaderRevealNoiseTransitionDemo = () => <TransitionDemoFrame
  artwork={["cloudForest", "roseIce"]}
  renderTransition={({ children, className, transitionKey }) => <ShaderRevealNoiseTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </ShaderRevealNoiseTransition>}
/>;
var stdin_default = ShaderRevealNoiseTransitionDemo;
export {
  stdin_default as default
};
