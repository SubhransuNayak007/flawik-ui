import * as React from "react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function MessageGroup({ className, ...props }) {
  return (
    <div
      data-slot="message-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  );
}

export function Message({ className, align = "start", ...props }) {
  return (
    <div
      data-slot="message"
      data-align={align}
      className={cn(
        "group/message relative flex w-full min-w-0 gap-2 text-sm data-[align=end]:flex-row-reverse",
        className
      )}
      {...props}
    />
  );
}

export function MessageAvatar({ className, ...props }) {
  return (
    <div
      data-slot="message-avatar"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center self-end overflow-hidden rounded-full bg-[var(--sunken,#F5F5F5)] text-xs font-semibold text-[var(--text-primary,#0A0A0A)]",
        className
      )}
      {...props}
    />
  );
}

export function MessageContent({ className, ...props }) {
  return (
    <div
      data-slot="message-content"
      className={cn(
        "flex w-full min-w-0 flex-col gap-1.5 break-words group-data-[align=end]/message:items-end",
        className
      )}
      {...props}
    />
  );
}

export function MessageHeader({ className, ...props }) {
  return (
    <div
      data-slot="message-header"
      className={cn(
        "flex max-w-full min-w-0 items-center px-3 text-xs font-semibold text-[var(--text-subtle,#737373)]",
        className
      )}
      {...props}
    />
  );
}

export function MessageFooter({ className, ...props }) {
  return (
    <div
      data-slot="message-footer"
      className={cn(
        "flex max-w-full min-w-0 items-center px-3 text-xs text-[var(--text-subtle,#737373)] group-data-[align=end]/message:justify-end",
        className
      )}
      {...props}
    />
  );
}

export default Message;
