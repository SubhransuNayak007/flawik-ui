import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import HeroUiDropdown from './HeroUiDropdown';

export default function HeroUiDropdownShowcase() {
  const [selected, setSelected] = useState('copy-source');

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiDropdown>
        <HeroUiDropdown.Trigger>
          <span>Library actions</span>
          <ChevronDown className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
        </HeroUiDropdown.Trigger>
        <HeroUiDropdown.Popover>
          <HeroUiDropdown.Menu aria-label="Library actions">
            <HeroUiDropdown.Section title="Component">
              <HeroUiDropdown.Item onAction={() => setSelected('copy-source')}>
                <span>Copy source</span>
                <HeroUiDropdown.ItemIndicator isSelected={selected === 'copy-source'} />
              </HeroUiDropdown.Item>
              <HeroUiDropdown.Item onAction={() => setSelected('preview-dark')}>
                <span>Toggle dark surface</span>
                <HeroUiDropdown.ItemIndicator isSelected={selected === 'preview-dark'} />
              </HeroUiDropdown.Item>
              <HeroUiDropdown.Item onAction={() => setSelected('cat-demo')}>
                <span>Load cat sample</span>
                <HeroUiDropdown.ItemIndicator isSelected={selected === 'cat-demo'} />
              </HeroUiDropdown.Item>
            </HeroUiDropdown.Section>
          </HeroUiDropdown.Menu>
        </HeroUiDropdown.Popover>
      </HeroUiDropdown>
    </div>
  );
}
