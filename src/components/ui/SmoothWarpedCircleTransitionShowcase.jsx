import React from "react";
"use client";
import WarpedCircleTransition from "./smooth/warped-circle-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const WarpedCircleTransitionDemo = () => <TransitionDemoFrame
  artwork={["yoga", "turquoiseFalls"]}
  renderTransition={({ children, className, transitionKey }) => <WarpedCircleTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </WarpedCircleTransition>}
/>;
var stdin_default = WarpedCircleTransitionDemo;
export {
  stdin_default as default
};
