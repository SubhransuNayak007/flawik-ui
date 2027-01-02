'use client';
import { useState, useRef, useEffect } from 'react';

const segments = [0.36, 0.22, 0.11, 0.04];
const team = [
  { id: 'miso', name: 'Miso', task: 'Shelf index' },
  { id: 'mochi', name: 'Mochi', task: 'Layout pass' },
  { id: 'pepper', name: 'Pepper', task: 'Snack audit' }
];

function Mark({ index }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
      {index % 3 === 0 ? (
        <>
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x="10.65" y="1" width="2.7" height="7.9" rx="1.35" transform={`rotate(${i * 36} 12 12)`} />
          ))}
        </>
      ) : index % 3 === 1 ? (
        <path d="M12 12A10 10 0 0 1 2 2h10zm0 0a10 10 0 0 1 10-10v10zm0 0a10 10 0 0 1 10 10H12zm0 0A10 10 0 0 1 2 22V12z" />
      ) : (
        <path d="m1 18 7-13h4l-7 13zm6 0 7-13h4l-7 13zm6 0 5.2-9.6L23 18z" />
      )}
    </svg>
  );
}

export default function RbAgentRelay({
  agents = team,
  value,
  defaultValue,
  onChange,
  label = 'Router',
  width = 356,
  spacing = 12,
  duration = 720,
  showTasks = true,
  disabled = false,
  className = ''
}) {
  const [local, setLocal] = useState(defaultValue ?? agents.find((a) => !a.disabled)?.id);
  const available = agents.filter((a) => !a.disabled);
  const selected = agents.find((a) => a.id === (value ?? local)) ?? available[0];
  const refs = useRef([]);
  const pulse = useRef(null);
  const hub = useRef(null);
  const target = useRef(null);
  const speed = useRef(duration);

  useEffect(() => {
    speed.current = duration;
  }, [duration]);

  useEffect(() => {
    if (
      !pulse.current ||
      !hub.current ||
      !target.current ||
      !speed.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const ms = Math.max(100, speed.current);
    const trail = Array.from(pulse.current.children).map((path, i) => {
      const len = segments[i];
      return path.animate(
        [
          { strokeDashoffset: String(0.08 + len), opacity: 0 },
          { strokeDashoffset: String(len - 0.31), opacity: 1, offset: 0.26 },
          { strokeDashoffset: String(len - 0.94), opacity: 1, offset: 0.72 },
          { strokeDashoffset: String(len - 1.42), opacity: 0 }
        ],
        { duration: ms, easing: 'cubic-bezier(.36,0,.26,1)' }
      );
    });
    const spin = hub.current.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(90deg)' }], {
      duration: ms * 0.84,
      easing: 'cubic-bezier(.2,.82,.22,1)'
    });
    const arrival = target.current.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(0.9)', offset: 0.28 },
        { transform: 'scale(1.09)', offset: 0.58 },
        { transform: 'scale(1)' }
      ],
      { delay: ms * 0.5, duration: ms * 0.63 }
    );
    return () => [...trail, spin, arrival].forEach((a) => a.cancel());
  }, [selected?.id]);

  if (!agents.length) return null;

  const choose = (agent) => {
    if (disabled || agent.disabled || selected?.id === agent.id) return;
    if (value === undefined) setLocal(agent.id);
    onChange?.(agent.id);
  };

  const gap = Math.max(0, spacing);
  const height = showTasks ? 56 : 46;
  const step = height + gap;
  const total = agents.length * step - gap;
  const wire = (i) => {
    const y = i * step + height / 2;
    return `M0 ${total / 2} C68 ${total / 2} 52 ${y} 120 ${y}`;
  };
  const d = selected ? wire(agents.indexOf(selected)) : '';

  return (
    <div
      className={`flex max-w-full items-center text-[14px] tracking-[-.02em] text-[var(--text-primary)] ${className}`}
      style={{ width, gap: 0 }}
      role="radiogroup"
      aria-label="Assign to helper"
      aria-disabled={disabled}
    >
      <div className="relative grid size-[58px] shrink-0 place-items-center rounded-[20px] border border-[var(--border)] bg-[var(--surface)] text-[var(--component-accent,#007AFF)] shadow-[0_2px_6px_rgba(0,0,0,0.05)] motion-safe:transition-colors motion-safe:duration-200">
        <svg
          viewBox="0 0 28 28"
          width="28"
          height="28"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          ref={hub}
          aria-hidden="true"
        >
          {[0, 90, 180, 270].map((angle) => (
            <path key={angle} d="M14 14C14 3 19 1 22 4C26 8 20 14 14 14Z" transform={`rotate(${angle} 14 14)`} />
          ))}
        </svg>
        {label && (
          <span className="absolute top-[calc(100%+8px)] max-w-full truncate text-[12px] font-semibold leading-[16px] text-[var(--text-secondary)]">
            {label}
          </span>
        )}
      </div>
      <svg
        className="block min-w-0 flex-1"
        viewBox={`0 0 120 ${total}`}
        style={{ height: total }}
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
      >
        {agents.map((a, i) => (
          <path
            key={a.id}
            d={wire(i)}
            stroke="var(--border-strong)"
            strokeWidth="1.4"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {selected && (
          <g stroke="var(--component-accent, #007AFF)" strokeWidth="1.6" strokeLinecap="round">
            <path d={d} opacity=".82" vectorEffect="non-scaling-stroke" />
            <g ref={pulse}>
              {segments.map((len, i) => (
                <path
                  key={len}
                  d={d}
                  pathLength="1"
                  stroke={i === 3 ? 'white' : undefined}
                  strokeOpacity={i === 3 ? 0.9 : 0.34 + i * 0.25}
                  strokeWidth={4 - i * 0.62}
                  strokeDasharray={`${len} 2`}
                  strokeDashoffset=".45"
                  opacity="0"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          </g>
        )}
      </svg>
      <div className="grid min-w-0 flex-[0_0_54%]" style={{ gap }}>
        {agents.map((a, i) => {
          const active = selected?.id === a.id;
          return (
            <button
              type="button"
              ref={(node) => {
                refs.current[i] = node;
              }}
              key={a.id}
              role="radio"
              aria-checked={active}
              tabIndex={active || (selected?.disabled && available[0] === a) ? 0 : -1}
              disabled={disabled || a.disabled}
              className="group flex min-w-0 cursor-pointer items-center gap-[10px] rounded-[17px] border border-[var(--border)] bg-[var(--surface)] py-[5px] pl-[6px] pr-[15px] text-start text-inherit shadow-[0_2px_6px_rgba(0,0,0,0.05)] [-webkit-tap-highlight-color:transparent] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] enabled:hover:bg-[var(--elevated)] aria-checked:border-[var(--component-accent,#007AFF)] aria-checked:bg-[var(--sunken)] disabled:cursor-default disabled:opacity-50 motion-safe:transition-[background-color,border-color,transform] motion-safe:duration-200 motion-safe:enabled:active:scale-[.975]"
              style={{ height }}
              onClick={() => choose(a)}
              onKeyDown={(e) => {
                const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
                if (!keys.includes(e.key)) return;
                e.preventDefault();
                const delta = keys.indexOf(e.key) < 2 ? 1 : -1;
                const next =
                  e.key === 'Home'
                    ? available[0]
                    : e.key === 'End'
                      ? available[available.length - 1]
                      : available[(available.indexOf(a) + delta + available.length) % available.length];
                if (!next) return;
                refs.current[agents.indexOf(next)]?.focus();
                choose(next);
              }}
            >
              <span
                className="grid aspect-square h-[calc(100%-2px)] shrink-0 place-items-center rounded-[12px] bg-[var(--sunken)] text-[var(--text-primary)] group-aria-checked:bg-[var(--component-accent,#007AFF)] group-aria-checked:text-white motion-safe:transition-colors motion-safe:duration-200"
                ref={active ? target : undefined}
                aria-hidden="true"
              >
                {a.icon ?? <Mark index={i} />}
              </span>
              <span className="min-w-0 truncate font-semibold leading-[18px]">
                {a.name}
                {showTasks && a.task && (
                  <span className="mt-px block truncate text-[12px] font-normal leading-[16px] tracking-[-.01em] text-[var(--text-secondary)]">
                    {a.task}
                  </span>
                )}
              </span>
              <span
                className="ms-auto size-[6px] shrink-0 scale-[.4] rounded-full bg-[var(--component-accent,#007AFF)] opacity-0 group-aria-checked:scale-100 group-aria-checked:opacity-100 motion-safe:transition-[opacity,transform] motion-safe:duration-200"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
