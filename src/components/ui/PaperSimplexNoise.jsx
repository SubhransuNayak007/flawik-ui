import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { SimplexNoise } from '@paper-design/shaders-react';

export default function PaperSimplexNoise({
  colors = ["#0A0A0A","#262626","#737373","#007AFF","#FFFFFF"],
  stepsPerColor = 2,
  softness = 0,
  speed = 0.5,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <SimplexNoise
      colors={colors}
      stepsPerColor={stepsPerColor}
      softness={softness}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
