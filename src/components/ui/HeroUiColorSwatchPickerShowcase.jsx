import React, { useState } from 'react';
import HeroUiColorSwatchPicker from './HeroUiColorSwatchPicker';

const COAT_SWATCHES = [
  { color: '#0A0A0A', label: 'Void black' },
  { color: '#404040', label: 'Slate grey' },
  { color: '#737373', label: 'Storm grey' },
  { color: '#D4D4D4', label: 'Mist silver' },
  { color: '#007AFF', label: 'Flawik blue' },
];

export default function HeroUiColorSwatchPickerShowcase() {
  const [selected, setSelected] = useState('#007AFF');
  const active = COAT_SWATCHES.find((s) => s.color === selected);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-4">
        <HeroUiColorSwatchPicker
          aria-label="Select coat accent color"
          value={selected}
          onChange={setSelected}
          size="lg"
        >
          {COAT_SWATCHES.map((swatch) => (
            <HeroUiColorSwatchPicker.Item
              key={swatch.color}
              color={swatch.color}
              aria-label={swatch.label}
            >
              <HeroUiColorSwatchPicker.Swatch />
              <HeroUiColorSwatchPicker.Indicator />
            </HeroUiColorSwatchPicker.Item>
          ))}
        </HeroUiColorSwatchPicker>
        <p className="text-xs text-[var(--text-secondary)]">
          Selected: <span className="font-semibold text-[var(--text-primary)]">{active?.label || selected}</span>
        </p>
      </div>
    </div>
  );
}
