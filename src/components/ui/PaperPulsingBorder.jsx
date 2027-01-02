import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { PulsingBorder } from '@paper-design/shaders-react';

export default function PaperPulsingBorder({
  colorBack = "#0A0A0A",
  colors = ["#007AFF","#4DA3FF","#FFFFFF"],
  roundness = 0.25,
  thickness = 0.1,
  bloom = 0.25,
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <PulsingBorder
      colorBack={colorBack}
      colors={colors}
      roundness={roundness}
      thickness={thickness}
      bloom={bloom}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
