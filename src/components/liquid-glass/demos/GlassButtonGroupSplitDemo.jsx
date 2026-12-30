import React from 'react';
import { ChevronDown, Copy, GitBranch } from 'lucide-react';
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator, GlassButtonGroupText } from '../index';

export function GlassButtonGroupSplitDemo() {
  return (
    <div className="flex flex-col items-center gap-10">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <GlassButtonGroup size="lg">
          <GlassButtonGroupItem>Follow</GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem aria-label="Follow options">
            <ChevronDown className="size-4" aria-hidden="true" />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup size="lg">
          <GlassButtonGroupText>
            <GitBranch className="size-4" aria-hidden="true" />
            main
          </GlassButtonGroupText>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem>
            <Copy className="size-4" aria-hidden="true" />
            Copy
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {['sm', 'md', 'lg'].map((size) => (
          <GlassButtonGroup key={size} size={size}>
            <GlassButtonGroupItem>Cut</GlassButtonGroupItem>
            <GlassButtonGroupItem>Copy</GlassButtonGroupItem>
            <GlassButtonGroupItem>Paste</GlassButtonGroupItem>
          </GlassButtonGroup>
        ))}
      </div>
    </div>
  );
}
