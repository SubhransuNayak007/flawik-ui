import React, { useState } from 'react';
import { Cloud, Navigation } from 'lucide-react';
import { GlassCard } from '../index';

const colours = ['#0a84ff', '#ff6b3d', '#30d158', '#ff375f', '#ffd60a', '#bf5af2'];

function Row({ shift, seconds, reverse = false }) {
  const pills = [...colours, ...colours].map((_, i) => colours[(i + shift) % colours.length]);
  return (
    <div
      data-glass-marquee
      className="flex w-max"
      style={{ '--glass-marquee-duration': `${seconds}s`, animationDirection: reverse ? 'reverse' : undefined }}
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex gap-3 pr-3">
          {pills.map((colour, i) => (
            <span key={i} className="h-12 w-24 shrink-0 rounded-full" style={{ background: colour }} />
          ))}
        </div>
      ))}
    </div>
  );
}

const FADE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1" preserveAspectRatio="none"><linearGradient id="f"><stop offset="0" stop-opacity="0"/><stop offset=".1"/><stop offset=".9"/><stop offset="1" stop-opacity="0"/></linearGradient><rect width="100" height="1" fill="url(#f)"/></svg>',
)}")`;

const fade = {
  maskImage: FADE,
  WebkitMaskImage: FADE,
  maskSize: '100% 100%',
  WebkitMaskSize: '100% 100%',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
};

export function GlassCardDemo() {
  const [today] = useState(() => new Date());

  const events = [
    { title: 'Design review', note: '10:00  Studio', colour: '#0a84ff' },
    { title: 'Team standup', note: '14:30  Room 4', colour: '#ff6b3d' },
  ];

  return (
    <div className="@container relative flex w-full items-center justify-center gap-5 overflow-hidden py-14">
      <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-center gap-3 overflow-hidden" style={fade}>
        <Row shift={0} seconds={40} />
        <Row shift={3} seconds={48} reverse />
      </div>

      <GlassCard live className="flex size-44 flex-col justify-between p-4">
        <div>
          <p className="flex items-center gap-1 text-[13px] font-semibold">
            Istanbul
            <Navigation className="size-2.5 fill-current" aria-hidden="true" />
          </p>
          <p className="mt-0.5 text-[44px] leading-none font-light tracking-[-0.04em]">16°</p>
        </div>
        <div className="text-[12px] leading-snug font-semibold">
          <Cloud className="mb-1 size-4 fill-current" aria-hidden="true" />
          <p>Cloudy</p>
          <p className="opacity-80">H:19° L:15°</p>
        </div>
      </GlassCard>

      <GlassCard live className="hidden h-44 w-64 flex-col justify-between p-5 @min-[520px]:flex">
        <div className="flex items-baseline justify-between">
          <p className="text-[14px] font-semibold">{today ? today.toLocaleDateString(undefined, { weekday: 'long' }) : 'Today'}</p>
          <p className="text-[34px] leading-none font-semibold tracking-[-0.05em] tabular-nums">{today?.getDate()}</p>
        </div>
        <ul className="flex flex-col gap-2">
          {events.map((e) => (
            <li key={e.title} className="flex items-stretch gap-2.5">
              <span className="w-1 shrink-0 rounded-full" style={{ background: e.colour }} />
              <span>
                <span className="block text-[13px] leading-tight font-semibold">{e.title}</span>
                <span className="block text-[11px] font-medium opacity-80">{e.note}</span>
              </span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </div>
  );
}
