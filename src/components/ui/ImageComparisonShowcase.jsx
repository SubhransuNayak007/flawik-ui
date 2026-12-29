import React from 'react';
import ImageComparison from './ImageComparison';

function SpecimenPane({ dark }) {
  return (
    <div
      className={`flex h-full w-full flex-col justify-between p-6 sm:p-8 ${
        dark ? 'bg-[#0A0A0A] text-white' : 'bg-white text-neutral-900'
      }`}
      style={{
        backgroundImage: dark
          ? 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.12) 1px, transparent 0)'
          : 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.1) 1px, transparent 0)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="flex items-center justify-between pt-8 text-[12px] font-mono opacity-60">
        <span>flawik / theme</span>
        <span>{dark ? 'neutral-950' : 'neutral-0'}</span>
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <span
          className="h-3 w-3 rounded-full"
          style={{ background: dark ? '#4DA3FF' : '#007AFF' }}
        />
        <p className="text-[36px] sm:text-[48px] font-semibold leading-[1.05] tracking-[-0.035em]">
          Purr-fect<br />Contrast
        </p>
        <p className={`text-[13px] ${dark ? 'text-neutral-400' : 'text-neutral-500'}`}>
          Same neutral ramp, opposite ends.
        </p>
      </div>

      <div className="flex items-center justify-center gap-2">
        {[1, 2, 3, 4].map((n) => (
          <span
            key={n}
            className="h-2 w-8 rounded-full"
            style={{
              background: dark
                ? `rgba(255,255,255,${n * 0.2})`
                : `rgba(0,0,0,${n * 0.18})`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function ImageComparisonShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="h-[320px] w-full max-w-[600px] sm:h-[360px]">
        <ImageComparison
          left={<SpecimenPane dark={false} />}
          right={<SpecimenPane dark />}
          leftLabel="Light"
          rightLabel="Dark"
        />
      </div>
    </div>
  );
}
