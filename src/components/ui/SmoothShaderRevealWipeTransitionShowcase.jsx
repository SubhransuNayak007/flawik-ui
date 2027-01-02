import React from "react";
"use client";
import ShaderRevealWipeTransition from "./smooth/shader-reveal-wipe-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const ShaderRevealWipeTransitionDemo = () => <TransitionDemoFrame
  artwork={["inkTide", "dawn"]}
  renderTransition={({ children, className, transitionKey }) => <ShaderRevealWipeTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </ShaderRevealWipeTransition>}
/>;
var stdin_default = ShaderRevealWipeTransitionDemo;
export {
  stdin_default as default
};
