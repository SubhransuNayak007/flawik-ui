import React from 'react';
import { PaperTexture } from '@paper-design/shaders-react';

export default function PaperPaperTexture({
  colorBack = "#F5F5F5",
  colorPaper = "#FFFFFF",
  colorShadow = "#D4D4D4",
  roughness = 0.4,
  fiber = 0.4,
  folds = 0.5,
  wrinkles = 1,
  style,
  ...props
}) {
  return (
    <PaperTexture
      colorBack={colorBack}
      colorPaper={colorPaper}
      colorShadow={colorShadow}
      roughness={roughness}
      fiber={fiber}
      folds={folds}
      wrinkles={wrinkles}
      style={{ width: '100%', height: '100%', ...style }}
      {...props}
    />
  );
}
