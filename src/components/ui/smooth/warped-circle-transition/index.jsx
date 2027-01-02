import React from "react";
"use client";
import SdfBlobTransition from "../sdf-blob-transition";
const WarpedCircleTransition = ({
  children,
  className,
  duration = 1120,
  onRest,
  transitionKey
}) => <SdfBlobTransition
  className={className}
  duration={duration}
  onRest={onRest}
  transitionKey={transitionKey}
  variant="warped"
>
    {children}
  </SdfBlobTransition>;
var stdin_default = WarpedCircleTransition;
export {
  stdin_default as default
};
