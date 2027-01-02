import React from "react";
const cn = (...c) => c.flat(Infinity).filter(Boolean).join(" ");
"use client";
import { FlagIcon, ShieldBan, ShieldCheck } from "lucide-react";
import { useState } from "react";
function SlidingButton({ connected, onConnectedChange, className }) {
  return <button
    type="button"
    role="switch"
    aria-checked={connected}
    className={cn(
      "touch-manipulation relative flex min-h-11 w-full items-center justify-between overflow-hidden rounded-2xl [corner-shape:squircle] bg-input transition-colors",
      className
    )}
    onClick={() => onConnectedChange(!connected)}
  >
      <span className="flex h-11 w-8 items-center justify-center" aria-hidden>
        <span
    className={cn("size-2.5 rounded-full bg-neutral-500 transition-opacity", {
      "opacity-0": connected,
      "opacity-100": !connected
    })}
  />
      </span>
      <span
    className={cn(
      "absolute z-10 flex h-10 w-[calc(100%-36px)] flex-col items-center justify-center gap-1 rounded-md bg-background shadow-sm transition-[left] duration-200 ease-out",
      connected ? "left-0.5" : "left-[34px]"
    )}
  >
        <span className="text-[13px] font-semibold leading-none text-foreground">
          {connected ? "Connected" : "Disconnected"}
        </span>
        <span
    className={cn("inline-flex items-center gap-1 text-[13px] font-medium leading-none", {
      "text-[var(--component-accent)]": connected,
        "text-neutral-500 dark:text-neutral-400": !connected
    })}
  >
          {connected ? <ShieldCheck size={12} aria-hidden /> : <ShieldBan size={12} aria-hidden />}
          {connected ? "Secured" : "Not secured"}
        </span>
      </span>
      <span className="flex h-11 w-8 items-center justify-center" aria-hidden>
        <span
    className={cn("size-2.5 rounded-full bg-neutral-500 transition-opacity", {
      "opacity-0": !connected,
      "opacity-100": connected
    })}
  />
      </span>
    </button>;
}
function VpnConnection({
  className,
  serverName = "Tokyo",
  latency = "53 ms",
  downloadMbps = "57.4",
  defaultConnected = false,
  connected: controlledConnected,
  onConnectedChange
}) {
  const [internalConnected, setInternalConnected] = useState(defaultConnected);
  const connected = controlledConnected ?? internalConnected;
  const setConnected = (next) => {
    if (controlledConnected === void 0) {
      setInternalConnected(next);
    }
    onConnectedChange?.(next);
  };
  return <div
    className={cn(
      "flex size-52 flex-col rounded-4xl [corner-shape:squircle] bg-neutral-950 p-4 font-sans shadow-[0_0_0_1px_rgb(255_255_255/0.06),inset_0_1px_0_rgb(255_255_255/0.06),0_16px_32px_-12px_rgb(0_0_0/0.35)]",
      className
    )}
  >
      <div className="flex shrink-0 items-center justify-between gap-2">
        <p className="truncate text-[15px] font-semibold leading-none text-neutral-400">
          {serverName}
        </p>
        <FlagIcon className="size-[15px] shrink-0 fill-neutral-400 text-neutral-400" aria-hidden />
      </div>
      <div className="mt-3 flex min-h-0 flex-1 flex-col gap-2 rounded-2xl [corner-shape:squircle] bg-card p-2 text-card-foreground">
        <div className="inline-flex max-w-fit items-center gap-1.5 rounded-md bg-neutral-500/15 px-1.5 py-1">
          <span className="size-2 animate-pulse rounded-full bg-neutral-500" aria-hidden />
          <span className="text-[13px] font-medium leading-none tabular-nums text-neutral-700 dark:text-neutral-400">
            {latency}
          </span>
        </div>
        <p className="px-0.5 text-[34px] font-semibold leading-none tabular-nums tracking-tight text-foreground">
          {downloadMbps}
          <span className="ml-1 text-[13px] font-medium tracking-normal text-muted-foreground">
            Mbps
          </span>
        </p>
        <div className="mt-auto">
          <SlidingButton connected={connected} onConnectedChange={setConnected} />
        </div>
      </div>
    </div>;
}
export {
  VpnConnection as default
};
