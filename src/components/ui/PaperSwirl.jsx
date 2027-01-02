import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { Swirl } from '@paper-design/shaders-react';

export default function PaperSwirl({
  colorBack = "#0A0A0A",
  colors = ["#FFFFFF","#4DA3FF","#262626"],
  bandCount = 4,
  twist = 0.1,
  speed = 0.32,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Swirl
      colorBack={colorBack}
      colors={colors}
      bandCount={bandCount}
      twist={twist}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
