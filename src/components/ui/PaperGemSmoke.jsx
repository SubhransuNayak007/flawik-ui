import React from 'react';
import { useReducedMotion } from 'framer-motion';
import { GemSmoke } from '@paper-design/shaders-react';

export default function PaperGemSmoke({
  colorBack = "#0A0A0A",
  colorInner = "#171717",
  colors = ["#FFFFFF","#4DA3FF"],
  shape = "diamond",
  size = 0.8,
  speed = 1,
  style,
  ...props
}) {
  const reduceMotion = useReducedMotion();

  return (
    <GemSmoke
      colorBack={colorBack}
      colorInner={colorInner}
      colors={colors}
      shape={shape}
      size={size}
      speed={reduceMotion ? 0 : speed}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
