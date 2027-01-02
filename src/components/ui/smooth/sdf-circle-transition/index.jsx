import React from "react";
"use client";
import SdfBlobTransition from "../sdf-blob-transition";
const SdfCircleTransition = ({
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
  variant="circle"
>
    {children}
  </SdfBlobTransition>;
var stdin_default = SdfCircleTransition;
export {
  stdin_default as default
};
