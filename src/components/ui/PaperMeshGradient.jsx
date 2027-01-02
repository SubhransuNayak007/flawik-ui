import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { MeshGradient } from '@paper-design/shaders-react';

export default function PaperMeshGradient({
  colors = ["#0A0A0A","#262626","#007AFF","#4DA3FF"],
  distortion = 0.8,
  swirl = 0.1,
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <MeshGradient
      colors={colors}
      distortion={distortion}
      swirl={swirl}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
