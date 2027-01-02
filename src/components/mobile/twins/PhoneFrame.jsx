import React from 'react';
import { Wifi, BatteryFull, Signal } from 'lucide-react';

/**
 * Clean monochrome phone viewport frame for live mobile pattern previews.
 * Switches geometry between iOS (rounded squircle + Dynamic Island + Home Indicator)
 * and Android Material 3 (compact radius + punch-hole camera + gesture bar).
 */
export default function PhoneFrame({
  platform = 'ios',
  dark = false,
  title = '',
  children,
}) {
  const isIos = platform === 'ios';
  const shellBg = dark ? '#0A0A0A' : '#FFFFFF';
  const shellText = dark ? '#FFFFFF' : '#0A0A0A';
  const shellMuted = dark ? '#A3A3A3' : '#525252';
  const shellSurface = dark ? '#171717' : '#F5F5F5';
  const shellBorder = dark ? '#262626' : '#E5E5E5';
  const frameBorder = dark ? '#404040' : '#171717';
  const accent = dark ? '#4DA3FF' : '#007AFF';
  const accentFill = '#0071EB';

  const vars = {
    '--m-bg': shellBg,
    '--m-surface': shellSurface,
    '--m-elevated': dark ? '#1F1F1F' : '#FAFAFA',
    '--m-border': shellBorder,
    '--m-text': shellText,
    '--m-muted': shellMuted,
    '--m-accent': accent,
    '--m-accent-fill': accentFill,
    '--m-radius': isIos ? '40px' : '28px',
  };

  return (
    <div
      className="relative mx-auto flex h-[576px] w-[288px] shrink-0 flex-col overflow-hidden border-[6px] shadow-[var(--shadow-xl)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      style={{
        ...vars,
        backgroundColor: shellBg,
        color: shellText,
        borderColor: frameBorder,
        borderRadius: isIos ? '44px' : '30px',
      }}
    >
      {/* Status bar */}
      <div className="relative z-20 flex h-11 shrink-0 items-center justify-between px-6 pt-1 text-[11px] font-semibold">
        <span className="tabular-nums">9:41</span>
        {isIos ? (
          <span
            aria-hidden="true"
            className="h-[22px] w-[82px] rounded-full bg-[var(--neutral-1000)]"
          />
        ) : (
          <span
            aria-hidden="true"
            className="h-[10px] w-[10px] rounded-full bg-[var(--neutral-1000)]"
          />
        )}
        <span className="flex items-center gap-1">
          <Signal className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
          <Wifi className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
          <BatteryFull className="h-3.5 w-3.5" strokeWidth={2.1} aria-hidden="true" />
        </span>
      </div>

      {/* Screen content */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        {title ? (
          <div className="shrink-0 px-4 pb-2 pt-1">
            <h4 className={`tracking-tight ${isIos ? 'text-[22px] font-semibold' : 'text-[20px] font-semibold'}`}>
              {title}
            </h4>
          </div>
        ) : null}
        <div className="relative min-h-0 flex-1 overflow-hidden">
          {children}
        </div>
      </div>

      {/* System home indicator / gesture pill */}
      <div className="relative z-20 flex h-5 shrink-0 items-center justify-center">
        <span
          aria-hidden="true"
          className="rounded-full transition-opacity duration-200"
          style={{
            width: isIos ? '108px' : '78px',
            height: isIos ? '4px' : '3.5px',
            backgroundColor: shellText,
            opacity: 0.32,
          }}
        />
      </div>
    </div>
  );
}
