import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { DotOrbit } from '@paper-design/shaders-react';

export default function PaperDotOrbit({
  colorBack = "#0A0A0A",
  colors = ["#FFFFFF","#A3A3A3","#007AFF","#4DA3FF"],
  size = 1,
  spreading = 1,
  speed = 1.5,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <DotOrbit
      colorBack={colorBack}
      colors={colors}
      size={size}
      spreading={spreading}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
