import React from 'react';
import { HalftoneCmyk } from '@paper-design/shaders-react';

export default function PaperHalftoneCmyk({
  image = "/images/cats/moon-cat.jpg",
  colorBack = "#FAFAFA",
  colorC = "#007AFF",
  colorM = "#737373",
  colorY = "#D4D4D4",
  colorK = "#0A0A0A",
  size = 0.2,
  contrast = 1,
  type = "ink",
  style,
  ...props
}) {
  return (
    <HalftoneCmyk
      image={image}
      colorBack={colorBack}
      colorC={colorC}
      colorM={colorM}
      colorY={colorY}
      colorK={colorK}
      size={size}
      contrast={contrast}
      type={type}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
