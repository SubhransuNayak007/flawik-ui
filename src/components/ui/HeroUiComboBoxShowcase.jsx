import React, { useState } from 'react';
import { Check } from 'lucide-react';
import HeroUiComboBox from './HeroUiComboBox';

const CAT_BREEDS = [
  { id: 'siamese', label: 'Siamese' },
  { id: 'british-shorthair', label: 'British Shorthair' },
  { id: 'maine-coon', label: 'Maine Coon' },
  { id: 'ragdoll', label: 'Ragdoll' },
  { id: 'scottish-fold', label: 'Scottish Fold' },
  { id: 'russian-blue', label: 'Russian Blue' },
];

export default function HeroUiComboBoxShowcase() {
  const [selectedKey, setSelectedKey] = useState('siamese');
  const [inputValue, setInputValue] = useState('Siamese');

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-[var(--text-primary)]">
          Favorite cat breed
        </label>
        <HeroUiComboBox
          items={CAT_BREEDS}
          selectedKey={selectedKey}
          onSelectionChange={setSelectedKey}
          inputValue={inputValue}
          onInputChange={setInputValue}
        >
          <HeroUiComboBox.InputGroup>
            <HeroUiComboBox.Value placeholder="Search breeds…" />
            <HeroUiComboBox.Trigger />
          </HeroUiComboBox.InputGroup>
          <HeroUiComboBox.Popover>
            {({ filteredItems, activeIndex, selectedKey: currentKey, selectItem }) =>
              filteredItems.length === 0 ? (
                <div className="px-3 py-2 text-xs text-[var(--text-subtle)]">
                  No matching breeds
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const isSelected = currentKey === item.id;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        selectItem(item);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                        isActive ? 'bg-[var(--sunken)]' : 'hover:bg-[var(--sunken)]'
                      } ${isSelected ? 'font-semibold text-[var(--component-accent,#007AFF)]' : 'text-[var(--text-primary)]'}`}
                    >
                      <span>{item.label}</span>
                      {isSelected ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                    </button>
                  );
                })
              )
            }
          </HeroUiComboBox.Popover>
        </HeroUiComboBox>
      </div>
    </div>
  );
}
