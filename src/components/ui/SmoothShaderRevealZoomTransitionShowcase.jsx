import React from "react";
"use client";
import ShaderRevealZoomTransition from "./smooth/shader-reveal-zoom-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const ShaderRevealZoomTransitionDemo = () => <TransitionDemoFrame
  artwork={["sapphireLake", "redEscarpment"]}
  renderTransition={({ children, className, transitionKey }) => <ShaderRevealZoomTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </ShaderRevealZoomTransition>}
/>;
var stdin_default = ShaderRevealZoomTransitionDemo;
export {
  stdin_default as default
};
