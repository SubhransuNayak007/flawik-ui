import React from 'react';
import PaperGemSmoke from './PaperGemSmoke';
import PaperShaderFrame from './PaperShaderFrame';

const PRESETS = {
  dark: {
    "colorBack": "#0A0A0A",
    "colorInner": "#171717",
    "colors": [
      "#FFFFFF",
      "#4DA3FF"
    ],
    "shape": "diamond",
    "size": 0.8
  },
  light: {
    "colorBack": "#F5F5F5",
    "colorInner": "#FFFFFF",
    "colors": [
      "#262626",
      "#007AFF"
    ],
    "shape": "diamond",
    "size": 0.8
  },
};

export default function PaperGemSmokeShowcase() {
  return (
    <PaperShaderFrame animated={true}>
      {({ isPaused, theme }) => (
        <PaperGemSmoke
          {...PRESETS[theme]}
          speed={isPaused ? 0 : 1} 
        />
      )}
    </PaperShaderFrame>
  );
}
