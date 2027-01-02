import React from "react";
const cn = (...c) => c.flat(Infinity).filter(Boolean).join(" ");
import { GraduationCap, XCircle } from "lucide-react";
const DEFAULT_SEGMENTS = [
  { value: 57, color: "rgb(163 163 163)" },
  { value: 24, color: "rgb(115 115 115)" },
  { value: 26, color: "rgb(212 212 212)" }
];
const formatTime = (totalMinutes) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return [hours, minutes].map((n) => String(n).padStart(2, "0")).join(":");
};
function SegmentBar({ segment, totalSum }) {
  const widthPercent = totalSum > 0 ? segment.value / totalSum * 100 : 0;
  return <div
    className="h-full rounded-sm"
    style={{ width: `${widthPercent}%`, backgroundColor: segment.color }}
  />;
}
function StudyTimer({
  className,
  segments = DEFAULT_SEGMENTS,
  sessionCount = 21
}) {
  const totalMinutes = segments.reduce((acc, segment) => acc + segment.value, 0);
  const time = formatTime(totalMinutes);
  return <div
    className={cn(
      "flex size-52 flex-col rounded-4xl [corner-shape:squircle] bg-zinc-900 p-4 font-sans text-white shadow-[0_0_0_1px_rgb(255_255_255/0.06),inset_0_1px_0_rgb(255_255_255/0.06),0_16px_32px_-12px_rgb(0_0_0/0.35)]",
      className
    )}
  >
      <div className="flex shrink-0 items-start justify-between">
        <button
    type="button"
    className={cn(
      "relative flex min-h-9 min-w-9 items-center justify-center rounded-full",
      "before:absolute before:inset-0 before:animate-pulse before:rounded-full before:border-2 before:border-neutral-500/80"
    )}
    aria-label="Study session"
  >
          <GraduationCap className="relative z-10 size-[18px]" strokeWidth={2} aria-hidden />
        </button>
        <div className="inline-flex items-center gap-1 rounded-full bg-neutral-400 px-2 py-1">
          <XCircle className="size-3 fill-zinc-900 text-neutral-400" aria-hidden />
          <span className="text-[13px] font-medium tabular-nums leading-none text-zinc-900">
            {sessionCount}
          </span>
        </div>
      </div>

      <div className="mt-3 shrink-0">
        <p className="text-[22px] font-normal leading-none tabular-nums tracking-tight">{time}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium leading-none">
          {segments.map((segment, index) => <span
    key={index}
    className="inline-flex items-center gap-2"
    style={{ color: segment.color }}
  >
              <span className="tabular-nums">{segment.value}m</span>
              {index !== segments.length - 1 ? <span className="size-1 rounded-full bg-zinc-600" aria-hidden /> : null}
            </span>)}
        </div>
      </div>

      <div className="mt-3 flex min-h-0 flex-1 gap-0.5">
        {segments.map((segment, index) => <SegmentBar key={index} segment={segment} totalSum={totalMinutes} />)}
      </div>
    </div>;
}
export {
  StudyTimer as default
};
