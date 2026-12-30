import React from 'react';
import { ChevronDown, Copy, Pencil, Share, Trash2 } from 'lucide-react';
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '../glass-dropdown-menu';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

export function GlassDropdownMenuDemo() {
  return (
    <div className="relative isolate flex h-96 w-full max-w-xl items-center justify-center">
      <LiquidGlassGridBackdrop />
      <GlassDropdownMenu over="center">
        <GlassDropdownMenuTrigger className="h-12 px-6 text-[15px]">
          Options
          <ChevronDown className="size-4 opacity-60" aria-hidden="true" />
        </GlassDropdownMenuTrigger>
        <GlassDropdownMenuContent>
          <GlassDropdownMenuItem>
            <Pencil className="size-4" aria-hidden="true" />
            Rename
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem>
            <Copy className="size-4" aria-hidden="true" />
            Duplicate
          </GlassDropdownMenuItem>
          <GlassDropdownMenuItem>
            <Share className="size-4" aria-hidden="true" />
            Share
          </GlassDropdownMenuItem>
          <GlassDropdownMenuSeparator />
          <GlassDropdownMenuItem destructive>
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </GlassDropdownMenuItem>
        </GlassDropdownMenuContent>
      </GlassDropdownMenu>
    </div>
  );
}
