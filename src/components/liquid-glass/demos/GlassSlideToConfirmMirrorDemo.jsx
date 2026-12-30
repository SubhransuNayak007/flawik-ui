import React, { useEffect, useState } from 'react';
import { AlarmClock } from 'lucide-react';
import { GlassSlideToConfirm } from '../index';

const clock = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });

export function GlassSlideToConfirmMirrorDemo() {
  const [time, setTime] = useState(() => clock());
  useEffect(() => {
    const id = setInterval(() => setTime(clock()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="@container w-full max-w-2xl px-4">
      <div className="flex flex-col items-center gap-8 @lg:flex-row @lg:justify-between">
        <div className="flex flex-col items-center @lg:items-start">
          <p className="flex items-center gap-2 text-lg text-neutral-600 dark:text-neutral-400">
            <AlarmClock className="size-5" aria-hidden="true" />
            <span>
              <span className="font-light">Time to</span> <span className="font-semibold">wake up</span>
            </span>
          </p>
          <p className={`mt-1 text-7xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white ${time ? '' : 'invisible'}`}>
            {time || '00:00'}
          </p>
        </div>
        <div className="flex w-full max-w-72 flex-col gap-3">
          <button
            type="button"
            className="h-24 w-full cursor-pointer rounded-full bg-orange-500 text-xl font-semibold text-white transition-transform duration-150 outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 motion-safe:active:scale-[0.97]"
          >
            Snooze
          </button>
          <GlassSlideToConfirm
            size="xl"
            fill={false}
            mirror
            icon={<span className="size-7 rounded-md bg-current" />}
            fillClassName="bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
            successLabel="Stopped"
            resetAfter={2600}
            onConfirm={() => {}}
          >
            Slide to stop
          </GlassSlideToConfirm>
        </div>
      </div>
    </div>
  );
}
