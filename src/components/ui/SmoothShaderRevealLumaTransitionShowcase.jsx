import React from "react";
"use client";
import ShaderRevealLumaTransition from "./smooth/shader-reveal-luma-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const ShaderRevealLumaTransitionDemo = () => <TransitionDemoFrame
  artwork={["cinema", "supper"]}
  renderTransition={({ children, className, transitionKey }) => <ShaderRevealLumaTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </ShaderRevealLumaTransition>}
/>;
var stdin_default = ShaderRevealLumaTransitionDemo;
export {
  stdin_default as default
};
