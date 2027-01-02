import React from "react";
"use client";
import ShaderRevealPushTransition from "./smooth/shader-reveal-push-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const ShaderRevealPushTransitionDemo = () => <TransitionDemoFrame
  artwork={["mirroredPeak", "autumnPath"]}
  renderTransition={({ children, className, transitionKey }) => <ShaderRevealPushTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </ShaderRevealPushTransition>}
/>;
var stdin_default = ShaderRevealPushTransitionDemo;
export {
  stdin_default as default
};
