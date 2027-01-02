import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { GrainGradient } from '@paper-design/shaders-react';

export default function PaperGrainGradient({
  colorBack = "#0A0A0A",
  colors = ["#007AFF","#4DA3FF","#FFFFFF","#262626"],
  softness = 0.5,
  intensity = 0.5,
  noise = 0.25,
  shape = "corners",
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <GrainGradient
      colorBack={colorBack}
      colors={colors}
      softness={softness}
      intensity={intensity}
      noise={noise}
      shape={shape}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
