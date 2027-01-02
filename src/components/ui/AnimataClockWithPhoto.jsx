import React, { useEffect, useState } from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

const getTime = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  return {
    hoursTens: Math.floor(hours / 10),
    hoursOnes: hours % 10,
    minutesTens: Math.floor(minutes / 10),
    minutesOnes: minutes % 10,
  };
};

/**
 * AnimataClockWithPhoto — photo-backed square clock widget that centers the stacked time readout on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataClockWithPhoto({
  src = '/images/cats/moon-cat.jpg',
  className = '',
}) {
  const [time, setTime] = useState(getTime);

  useEffect(() => {
    let timeout;
    const updateTime = () => {
      const now = new Date();
      const secondsUntilNextMinute = 60 - now.getSeconds();
      setTime(getTime());
      timeout = setTimeout(updateTime, secondsUntilNextMinute * 1000);
    };
    timeout = setTimeout(updateTime, 1000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <div
      className={cn(
        'group/clock relative size-52 overflow-hidden rounded-3xl border border-[var(--border)] bg-black shadow-md',
        className,
      )}
    >
      <img
        src={src}
        alt="Moon cat"
        className="size-full object-cover opacity-80 transition-[transform,filter] duration-500 group-hover/clock:scale-105 group-hover/clock:blur-[1px] motion-reduce:transition-none motion-reduce:group-hover/clock:scale-100"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute inset-0 z-10 flex flex-col items-end justify-center pr-5 text-[72px] font-semibold leading-[0.9] tabular-nums tracking-tighter text-white transition-transform duration-500 group-hover/clock:-translate-x-8 motion-reduce:transition-none motion-reduce:group-hover/clock:translate-x-0">
        <div className="flex">
          <span>{time.hoursTens}</span>
          <span>{time.hoursOnes}</span>
        </div>
        <div className="flex text-[var(--component-accent)]">
          <span>{time.minutesTens}</span>
          <span>{time.minutesOnes}</span>
        </div>
      </div>
    </div>
  );
}
