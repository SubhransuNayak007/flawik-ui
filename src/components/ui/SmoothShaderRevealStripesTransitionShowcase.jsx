import React from "react";
"use client";
import ShaderRevealStripesTransition from "./smooth/shader-reveal-stripes-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const ShaderRevealStripesTransitionDemo = () => <TransitionDemoFrame
  artwork={["sandstoneWindow", "poppyField"]}
  renderTransition={({ children, className, transitionKey }) => <ShaderRevealStripesTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </ShaderRevealStripesTransition>}
/>;
var stdin_default = ShaderRevealStripesTransitionDemo;
export {
  stdin_default as default
};
