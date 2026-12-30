import React from 'react';
import { Download, FolderInput, Heart, MoreHorizontal, Share, Trash2 } from 'lucide-react';
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from '../glass-menu';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

export function GlassMenuDemo() {
  return (
    <div className="relative isolate flex h-[26rem] w-full max-w-xl items-center justify-center">
      <LiquidGlassGridBackdrop rows={9} />
      <GlassMenu>
        <GlassMenuTrigger aria-label="More" className="w-12 px-0">
          <MoreHorizontal className="size-5" aria-hidden="true" />
        </GlassMenuTrigger>
        <GlassMenuContent align="center">
          <GlassMenuItem>
            <Heart className="size-4" aria-hidden="true" />
            Save to library
          </GlassMenuItem>
          <GlassMenuItem>
            <Share className="size-4" aria-hidden="true" />
            Share
          </GlassMenuItem>
          <GlassMenuItem>
            <Download className="size-4" aria-hidden="true" />
            Download
          </GlassMenuItem>
          <GlassMenuSub>
            <GlassMenuSubTrigger>
              <FolderInput className="size-4" aria-hidden="true" />
              Move to
            </GlassMenuSubTrigger>
            <GlassMenuSubContent>
              <GlassMenuItem>Favourites</GlassMenuItem>
              <GlassMenuItem>Archive</GlassMenuItem>
              <GlassMenuItem>New folder…</GlassMenuItem>
            </GlassMenuSubContent>
          </GlassMenuSub>
          <GlassMenuSeparator />
          <GlassMenuItem destructive>
            <Trash2 className="size-4" aria-hidden="true" />
            Delete
          </GlassMenuItem>
        </GlassMenuContent>
      </GlassMenu>
    </div>
  );
}
