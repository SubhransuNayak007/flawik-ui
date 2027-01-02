import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
} from "react";
import { X } from "lucide-react";

const ModalContext = createContext({
  isOpen: false,
  setOpen: () => {},
  titleId: "",
  placement: "center",
  size: "md",
});

function ModalRoot({
  children,
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  state,
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const titleId = useId();

  const isOpen = state
    ? state.isOpen
    : controlledOpen !== undefined
      ? controlledOpen
      : internalOpen;

  const setOpen = useCallback(
    (next) => {
      if (state?.setOpen) {
        state.setOpen(next);
        return;
      }
      if (controlledOpen === undefined) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
    },
    [state, controlledOpen, onOpenChange]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, setOpen]);

  const contextValue = useMemo(
    () => ({ isOpen, setOpen, titleId }),
    [isOpen, setOpen, titleId]
  );

  return (
    <ModalContext.Provider value={contextValue}>
      <div data-slot="modal-root">{children}</div>
    </ModalContext.Provider>
  );
}

function ModalTrigger({ children, className = "", onClick, ...props }) {
  const { isOpen, setOpen } = useContext(ModalContext);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      data-slot="modal-trigger"
      onClick={(e) => {
        onClick?.(e);
        setOpen(true);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setOpen(true);
        }
      }}
      className={`inline-flex cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalBackdrop({
  children,
  className = "",
  variant = "opaque",
  isDismissable = true,
  isOpen: backdropOpen,
  onClick,
  ...props
}) {
  const ctx = useContext(ModalContext);
  const open = backdropOpen !== undefined ? backdropOpen : ctx.isOpen;

  if (!open) return null;

  const bgClass =
    variant === "blur"
      ? "bg-black/40 backdrop-blur-sm"
      : variant === "transparent"
        ? "bg-transparent"
        : "bg-black/50";

  return (
    <div
      data-slot="modal-backdrop"
      data-variant={variant}
      onClick={(e) => {
        onClick?.(e);
        if (isDismissable && e.target === e.currentTarget) {
          ctx.setOpen(false);
        }
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${bgClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalContainer({
  children,
  className = "",
  placement = "center",
  size = "md",
  ...props
}) {
  const sizeClass =
    size === "xs"
      ? "max-w-xs"
      : size === "sm"
        ? "max-w-sm"
        : size === "lg"
          ? "max-w-lg"
          : size === "cover"
            ? "max-w-3xl"
            : "max-w-md";

  const alignClass =
    placement === "top"
      ? "self-start mt-10"
      : placement === "bottom"
        ? "self-end mb-10"
        : "self-center";

  return (
    <div
      data-slot="modal-container"
      data-placement={placement}
      data-size={size}
      className={`relative w-full ${sizeClass} ${alignClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalDialog({ children, className = "", ...props }) {
  const { titleId } = useContext(ModalContext);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-slot="modal-dialog"
      className={`relative flex w-full flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text-primary)] shadow-[var(--shadow-lg)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalHeader({ children, className = "", ...props }) {
  return (
    <div
      data-slot="modal-header"
      className={`flex flex-col gap-1.5 pr-8 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalIcon({ children, className = "", ...props }) {
  return (
    <div
      data-slot="modal-icon"
      className={`mb-1 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalHeading({ children, className = "", ...props }) {
  const { titleId } = useContext(ModalContext);

  return (
    <h2
      id={titleId}
      data-slot="modal-heading"
      className={`m-0 text-base font-semibold text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </h2>
  );
}

function ModalBody({ children, className = "", ...props }) {
  return (
    <div
      data-slot="modal-body"
      className={`text-sm leading-relaxed text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalFooter({ children, className = "", ...props }) {
  return (
    <div
      data-slot="modal-footer"
      className={`flex items-center justify-end gap-2 pt-1 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ModalCloseTrigger({ children, className = "", onClick, ...props }) {
  const { setOpen } = useContext(ModalContext);

  return (
    <button
      type="button"
      aria-label="Close modal"
      data-slot="modal-close-trigger"
      onClick={(e) => {
        onClick?.(e);
        setOpen(false);
      }}
      className={`absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-subtle)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children ?? <X className="h-4 w-4" />}
    </button>
  );
}

export const HeroUiModal = Object.assign(ModalRoot, {
  Trigger: ModalTrigger,
  Backdrop: ModalBackdrop,
  Container: ModalContainer,
  Dialog: ModalDialog,
  Header: ModalHeader,
  Icon: ModalIcon,
  Heading: ModalHeading,
  Body: ModalBody,
  Footer: ModalFooter,
  CloseTrigger: ModalCloseTrigger,
});

export default HeroUiModal;
