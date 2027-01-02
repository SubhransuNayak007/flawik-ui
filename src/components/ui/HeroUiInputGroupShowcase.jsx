import React from 'react';
import { Search } from 'lucide-react';
import HeroUiInputGroup from './HeroUiInputGroup';

export default function HeroUiInputGroupShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col gap-3">
        <HeroUiInputGroup>
          <HeroUiInputGroup.Prefix>
            <Search className="h-4 w-4" aria-hidden="true" />
          </HeroUiInputGroup.Prefix>
          <HeroUiInputGroup.Input placeholder="Search cat components…" />
          <HeroUiInputGroup.Suffix>
            <span className="rounded bg-[var(--sunken)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--text-subtle)]">
              ⌘K
            </span>
          </HeroUiInputGroup.Suffix>
        </HeroUiInputGroup>

        <HeroUiInputGroup variant="secondary">
          <HeroUiInputGroup.Prefix>
            <span className="text-xs text-[var(--text-subtle)]">flawik.dev/</span>
          </HeroUiInputGroup.Prefix>
          <HeroUiInputGroup.Input placeholder="siamese" />
        </HeroUiInputGroup>
      </div>
    </div>
  );
}
