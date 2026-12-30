import React from 'react';
import { Archive, ArrowLeft, BellOff, Clock, Flag, MailOpen, MoreHorizontal, Tag, Trash2 } from 'lucide-react';
import { GlassButtonGroup, GlassButtonGroupItem } from '../index';
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '../glass-menu';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

export function GlassButtonGroupDemo() {
  return (
    <div className="@container relative isolate flex h-72 w-full max-w-xl items-center justify-center">
      <LiquidGlassGridBackdrop />
      <GlassButtonGroup aria-label="Message">
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Back">
            <ArrowLeft className="size-4" aria-hidden="true" />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Archive" className="@min-[440px]:[--glass-open:1]">
            <Archive className="size-4" aria-hidden="true" />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem reveal="Report" className="@min-[440px]:[--glass-open:1]">
            <Flag className="size-4" aria-hidden="true" />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassButtonGroup>
          <GlassButtonGroupItem reveal="Snooze">
            <Clock className="size-4" aria-hidden="true" />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
        <GlassMenu>
          <GlassButtonGroup>
            <GlassMenuTrigger asChild>
              <GlassButtonGroupItem aria-label="More" className="px-0">
                <MoreHorizontal className="size-4" aria-hidden="true" />
              </GlassButtonGroupItem>
            </GlassMenuTrigger>
          </GlassButtonGroup>
          <GlassMenuContent align="end">
            <GlassMenuItem>
              <MailOpen className="size-4" aria-hidden="true" />
              Mark as read
            </GlassMenuItem>
            <GlassMenuItem>
              <Tag className="size-4" aria-hidden="true" />
              Add label
            </GlassMenuItem>
            <GlassMenuItem>
              <BellOff className="size-4" aria-hidden="true" />
              Mute thread
            </GlassMenuItem>
            <GlassMenuSeparator />
            <GlassMenuItem destructive>
              <Trash2 className="size-4" aria-hidden="true" />
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </GlassButtonGroup>
    </div>
  );
}
