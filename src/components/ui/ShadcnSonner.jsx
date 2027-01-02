import * as React from "react";
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

let nextId = 1;
const listeners = new Set();
let toastsState = [];

function emit() {
  listeners.forEach((fn) => fn(toastsState));
}

function dismissToast(id) {
  toastsState = toastsState.filter((t) => t.id !== id);
  emit();
}

function pushToast(message, options = {}) {
  const id = nextId++;
  const entry = {
    id,
    title: message,
    description: options.description,
    type: options.type || "default",
    action: options.action,
  };
  toastsState = [...toastsState, entry].slice(-4);
  emit();
  const duration = options.duration ?? 3500;
  if (duration > 0) {
    setTimeout(() => dismissToast(id), duration);
  }
  return id;
}

export const toast = Object.assign(
  (message, options) => pushToast(message, { ...options, type: "default" }),
  {
    success: (message, options) => pushToast(message, { ...options, type: "success" }),
    info: (message, options) => pushToast(message, { ...options, type: "info" }),
    warning: (message, options) => pushToast(message, { ...options, type: "warning" }),
    error: (message, options) => pushToast(message, { ...options, type: "error" }),
    loading: (message, options) => pushToast(message, { ...options, type: "loading" }),
    dismiss: dismissToast,
  }
);

const ICONS = {
  success: CircleCheckIcon,
  info: InfoIcon,
  warning: TriangleAlertIcon,
  error: OctagonXIcon,
  loading: Loader2Icon,
};

export function Toaster({ className, position = "bottom-right", ...props }) {
  const [items, setItems] = React.useState(toastsState);

  React.useEffect(() => {
    listeners.add(setItems);
    return () => {
      listeners.delete(setItems);
    };
  }, []);

  if (items.length === 0) return null;

  const posClass =
    position === "top-right"
      ? "top-4 right-4"
      : position === "top-left"
        ? "top-4 left-4"
        : position === "bottom-left"
          ? "bottom-4 left-4"
          : "bottom-4 right-4";

  return (
    <div
      role="region"
      aria-label="Notifications"
      aria-live="polite"
      data-slot="toaster"
      className={cn("pointer-events-none fixed z-50 flex w-full max-w-xs flex-col gap-2", posClass, className)}
      {...props}
    >
      {items.map((item) => {
        const Icon = ICONS[item.type];
        return (
          <div
            key={item.id}
            role="status"
            data-slot="toast"
            data-type={item.type}
            className="pointer-events-auto flex items-start gap-2.5 rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-3 text-sm text-[var(--text-primary,#0A0A0A)] shadow-md"
          >
            {Icon && (
              <Icon
                aria-hidden="true"
                className={cn(
                  "mt-0.5 size-4 shrink-0 text-[var(--text-primary,#0A0A0A)]",
                  item.type === "loading" && "animate-spin motion-reduce:animate-none"
                )}
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[var(--text-primary,#0A0A0A)]">{item.title}</p>
              {item.description && (
                <p className="mt-0.5 text-xs text-[var(--text-secondary,#525252)]">
                  {item.description}
                </p>
              )}
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => dismissToast(item.id)}
              className="inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-[var(--text-subtle,#737373)] hover:bg-[var(--sunken,#F5F5F5)] hover:text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            >
              <XIcon className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default Toaster;
