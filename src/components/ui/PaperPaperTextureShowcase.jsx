import React from 'react';
import PaperPaperTexture from './PaperPaperTexture';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colorPaper": "#171717",
    "colorShadow": "#000000",
    "roughness": 0.4,
    "fiber": 0.4,
    "folds": 0.5,
    "wrinkles": 1
  },
  light: {
    "colorBack": "#F5F5F5",
    "colorPaper": "#FFFFFF",
    "colorShadow": "#D4D4D4",
    "roughness": 0.4,
    "fiber": 0.4,
    "folds": 0.5,
    "wrinkles": 1
  },
};

export default function PaperPaperTextureShowcase() {
  return (
    <PaperShaderFrame animated={false} defaultTheme="light">
      {({ theme }) => (
        <PaperPaperTexture
          {...PRESETS[theme]}
          
        />
      )}
    </PaperShaderFrame>
  );
}
