import React from "react";
"use client";
import ShaderRevealPlanetaryTransition from "./smooth/shader-reveal-planetary-transition";
import { TransitionDemoFrame } from "./smooth-examples/transition-demo-frame";
const ShaderRevealPlanetaryTransitionDemo = () => <TransitionDemoFrame
  artwork={["roseIce", "shoreFoam"]}
  renderTransition={({ children, className, transitionKey }) => <ShaderRevealPlanetaryTransition
    className={className}
    transitionKey={transitionKey}
  >
        {children}
      </ShaderRevealPlanetaryTransition>}
/>;
var stdin_default = ShaderRevealPlanetaryTransitionDemo;
export {
  stdin_default as default
};
