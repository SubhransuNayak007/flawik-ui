import React from "react";
"use client";
import RadialCirclesTransition from "./smooth/radial-circles-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const RadialCirclesTransitionDemo = () => <TransitionDemoFrame
  artwork={["winterCascade", "coastalCurve"]}
  renderTransition={({ children, className, transitionKey }) => <RadialCirclesTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </RadialCirclesTransition>}
/>;
var stdin_default = RadialCirclesTransitionDemo;
export {
  stdin_default as default
};
