import React, { useState } from 'react';
import { AlarmClock, Moon, Sunrise } from 'lucide-react';
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '../glass-popover';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

const times = [
  { id: 'hour', label: 'In an hour', icon: AlarmClock },
  { id: 'tonight', label: 'Tonight at 8', icon: Moon },
  { id: 'tomorrow', label: 'Tomorrow morning', icon: Sunrise },
];

export function GlassPopoverDemo() {
  const [picked, setPicked] = useState(null);
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center">
      <LiquidGlassGridBackdrop />
      <GlassPopover>
        <GlassPopoverTrigger>
          <AlarmClock className="size-4" aria-hidden="true" />
          {times.find((t) => t.id === picked)?.label ?? 'Remind me'}
        </GlassPopoverTrigger>
        <GlassPopoverContent>
          <GlassPopoverTitle>Remind me</GlassPopoverTitle>
          <GlassPopoverDescription>We will send one notification, then leave you alone.</GlassPopoverDescription>
          <div className="flex flex-col gap-1.5">
            {times.map(({ id, label, icon: Icon }) => (
              <GlassPopoverClose key={id} className="justify-start px-4" onClick={() => setPicked(id)}>
                <Icon className="size-4" aria-hidden="true" />
                {label}
              </GlassPopoverClose>
            ))}
          </div>
        </GlassPopoverContent>
      </GlassPopover>
    </div>
  );
}
