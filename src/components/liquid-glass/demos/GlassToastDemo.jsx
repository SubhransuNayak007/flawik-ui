import React, { useEffect, useRef, useState } from 'react';
import { Bell } from 'lucide-react';
import { GlassButton } from '../index';
import { createToaster, GlassToaster } from '../glass-toast';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

const NEWS = [
  { title: 'Event created', description: 'Friday, June 12 at 10:00', action: 'Undo' },
  { title: 'Message sent', description: 'To the whole design team', action: 'Undo' },
  { title: 'Hollis joined the board', description: 'They can edit the launch plan', action: 'Open' },
  { title: 'Invoice sent', description: 'Ines Moreau - $240.00', action: 'View' },
];

export function GlassToastDemo() {
  const [toast] = useState(() => createToaster());
  const count = useRef(0);
  useEffect(() => () => void toast.dismiss(), [toast]);

  const notify = () => {
    const news = NEWS[count.current++ % NEWS.length];
    toast(news.title, { description: news.description, action: { label: news.action } });
  };

  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl items-center justify-center">
      <LiquidGlassGridBackdrop />
      <GlassButton size="lg" icon={<Bell className="size-4" aria-hidden="true" />} iconPosition="start" onClick={notify}>
        Notify
      </GlassButton>
      <GlassToaster toaster={toast} title="Notifications" />
    </div>
  );
}
