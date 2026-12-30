import React, { useState } from 'react';
import { Crop, Layers, MousePointer2, Type } from 'lucide-react';
import { GlassTabs } from '../index';

const tools = {
  select: { title: 'Select', hint: 'Move, align and resize layers' },
  crop: { title: 'Crop', hint: 'Trim frame to 16:9 or 4:5' },
  text: { title: 'Type', hint: 'Add heading or caption text' },
  layers: { title: 'Layers', hint: 'Group, mask and reorder' },
};

export function GlassTabsVerticalDemo() {
  const [tool, setTool] = useState('select');
  const { title, hint } = tools[tool];
  return (
    <div className="flex items-center gap-8">
      <GlassTabs
        aria-label="Tools"
        orientation="vertical"
        size="lg"
        value={tool}
        onValueChange={setTool}
        options={[
          { value: 'select', label: tools.select.title, icon: <MousePointer2 className="size-4" aria-hidden="true" /> },
          { value: 'crop', label: tools.crop.title, icon: <Crop className="size-4" aria-hidden="true" /> },
          { value: 'text', label: tools.text.title, icon: <Type className="size-4" aria-hidden="true" /> },
          { value: 'layers', label: tools.layers.title, icon: <Layers className="size-4" aria-hidden="true" /> },
        ]}
      />
      <div className="w-44 rounded-2xl bg-black/[0.04] p-4 dark:bg-white/[0.06]">
        <p className="text-sm font-semibold text-neutral-900 dark:text-white">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">{hint}</p>
      </div>
    </div>
  );
}
