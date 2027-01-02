import React from "react";
"use client";
import ShaderRevealCircleTransition from "./smooth/shader-reveal-circle-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const ShaderRevealCircleTransitionDemo = () => <TransitionDemoFrame
  artwork={["coastalCurve", "glacierFace"]}
  renderTransition={({ children, className, transitionKey }) => <ShaderRevealCircleTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </ShaderRevealCircleTransition>}
/>;
var stdin_default = ShaderRevealCircleTransitionDemo;
export {
  stdin_default as default
};
