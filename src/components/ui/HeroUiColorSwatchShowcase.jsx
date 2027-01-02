import React from 'react';
import HeroUiColorSwatch from './HeroUiColorSwatch';

const SWATCHES = [
  { color: '#0A0A0A', colorName: 'Obsidian cat coat' },
  { color: '#525252', colorName: 'Russian blue coat' },
  { color: '#D4D4D4', colorName: 'Silver tabby coat' },
  { color: '#FFFFFF', colorName: 'Snowshoe white coat' },
  { color: 'var(--component-accent, #007AFF)', colorName: 'Library accent blue' },
];

export default function HeroUiColorSwatchShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-3">
          {SWATCHES.map((swatch) => (
            <HeroUiColorSwatch
              key={swatch.colorName}
              color={swatch.color}
              colorName={swatch.colorName}
              size="lg"
            />
          ))}
        </div>
        <div className="flex items-center gap-3">
          {(['xs', 'sm', 'md', 'lg', 'xl']).map((size) => (
            <HeroUiColorSwatch
              key={size}
              color="var(--component-accent, #007AFF)"
              colorName={`Accent swatch ${size}`}
              shape="square"
              size={size}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <HeroUiColorSwatch
            color="rgba(0, 122, 255, 0.4)"
            colorName="Translucent accent"
            size="sm"
          />
          <span>Translucent coat tint</span>
        </div>
      </div>
    </div>
  );
}
