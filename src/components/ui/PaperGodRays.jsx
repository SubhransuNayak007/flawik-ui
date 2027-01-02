import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { GodRays } from '@paper-design/shaders-react';

export default function PaperGodRays({
  colorBack = "#0A0A0A",
  colorBloom = "#007AFF",
  colors = ["#007AFF","#4DA3FF","#FFFFFF","#737373"],
  density = 0.3,
  intensity = 0.8,
  bloom = 0.4,
  speed = 0.75,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <GodRays
      colorBack={colorBack}
      colorBloom={colorBloom}
      colors={colors}
      density={density}
      intensity={intensity}
      bloom={bloom}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
