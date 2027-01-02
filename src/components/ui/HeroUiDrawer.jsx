import React, { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const DrawerContext = createContext({
  isOpen: false,
  setOpen: () => {},
  placement: 'bottom',
  isDismissable: true,
  titleId: '',
  triggerRef: { current: null },
});

const PLACEMENT_CLASSES = {
  bottom: 'inset-x-0 bottom-0 max-h-[85vh] rounded-t-2xl border-t',
  top: 'inset-x-0 top-0 max-h-[85vh] rounded-b-2xl border-b',
  right: 'inset-y-0 right-0 w-full max-w-sm rounded-l-2xl border-l',
  left: 'inset-y-0 left-0 w-full max-w-sm rounded-r-2xl border-r',
};

const BACKDROP_VARIANTS = {
  opaque: 'bg-black/50',
  blur: 'bg-black/40 backdrop-blur-sm',
  transparent: 'bg-transparent',
};

export function DrawerRoot({
  isOpen: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  state,
  children,
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const triggerRef = useRef(null);
  const titleId = useId();

  const isOpen = state
    ? state.isOpen
    : controlledOpen !== undefined
      ? controlledOpen
      : internalOpen;

  const setOpen = useCallback(
    (next) => {
      if (state) {
        state.setOpen(next);
      } else {
        if (controlledOpen === undefined) setInternalOpen(next);
        onOpenChange?.(next);
      }
      if (!next) {
        triggerRef.current?.focus();
      }
    },
    [state, controlledOpen, onOpenChange],
  );

  const contextValue = useMemo(
    () => ({ isOpen, setOpen, placement: 'bottom', isDismissable: true, titleId, triggerRef }),
    [isOpen, setOpen, titleId],
  );

  return (
    <DrawerContext.Provider value={contextValue}>
      {children}
    </DrawerContext.Provider>
  );
}

DrawerRoot.displayName = 'HeroUI.Drawer';

export function DrawerTrigger({ children, className = '', onClick, ...props }) {
  const ctx = useContext(DrawerContext);

  return (
    <button
      ref={ctx.triggerRef}
      type="button"
      data-slot="drawer-trigger"
      aria-haspopup="dialog"
      aria-expanded={ctx.isOpen}
      onClick={(e) => {
        ctx.setOpen(true);
        onClick?.(e);
      }}
      className={`inline-flex items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

DrawerTrigger.displayName = 'HeroUI.Drawer.Trigger';

export function DrawerBackdrop({
  variant = 'opaque',
  isDismissable = true,
  className = '',
  children,
  ...props
}) {
  const ctx = useContext(DrawerContext);

  useEffect(() => {
    if (!ctx.isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape' && isDismissable) ctx.setOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [ctx.isOpen, ctx.setOpen, isDismissable]);

  if (!ctx.isOpen || typeof document === 'undefined') return null;

  const updatedCtx = { ...ctx, isDismissable };

  return createPortal(
    <DrawerContext.Provider value={updatedCtx}>
      <div
        data-slot="drawer-backdrop"
        onMouseDown={(e) => {
          if (isDismissable && e.target === e.currentTarget) {
            ctx.setOpen(false);
          }
        }}
        className={`fixed inset-0 z-50 ${BACKDROP_VARIANTS[variant] || BACKDROP_VARIANTS.opaque} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </DrawerContext.Provider>,
    document.body,
  );
}

DrawerBackdrop.displayName = 'HeroUI.Drawer.Backdrop';

export function DrawerContent({ placement = 'bottom', className = '', children, ...props }) {
  const ctx = useContext(DrawerContext);
  const updatedCtx = useMemo(() => ({ ...ctx, placement }), [ctx, placement]);

  return (
    <DrawerContext.Provider value={updatedCtx}>
      <div
        data-slot="drawer-content"
        data-placement={placement}
        className={`fixed z-50 flex flex-col border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)] shadow-2xl ${PLACEMENT_CLASSES[placement] || PLACEMENT_CLASSES.bottom} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </DrawerContext.Provider>
  );
}

DrawerContent.displayName = 'HeroUI.Drawer.Content';

export function DrawerDialog({ children, className = '', ...props }) {
  const ctx = useContext(DrawerContext);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={ctx.titleId}
      data-slot="drawer-dialog"
      data-placement={ctx.placement}
      className={`relative flex h-full flex-col overflow-hidden ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DrawerDialog.displayName = 'HeroUI.Drawer.Dialog';

export function DrawerHandle({ className = '', ...props }) {
  return (
    <div
      aria-hidden="true"
      data-slot="drawer-handle"
      className={`flex justify-center pt-3 pb-1 ${className}`.trim()}
      {...props}
    >
      <div
        data-slot="drawer-handle-bar"
        className="h-1 w-10 rounded-full bg-[var(--border-strong)]"
      />
    </div>
  );
}

DrawerHandle.displayName = 'HeroUI.Drawer.Handle';

export function DrawerHeader({ children, className = '', ...props }) {
  return (
    <div
      data-slot="drawer-header"
      className={`flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DrawerHeader.displayName = 'HeroUI.Drawer.Header';

export function DrawerHeading({ children, className = '', ...props }) {
  const ctx = useContext(DrawerContext);

  return (
    <h2
      id={ctx.titleId}
      data-slot="drawer-heading"
      className={`m-0 text-base font-semibold text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </h2>
  );
}

DrawerHeading.displayName = 'HeroUI.Drawer.Heading';

export function DrawerBody({ children, className = '', ...props }) {
  return (
    <div
      data-slot="drawer-body"
      className={`flex-1 overflow-y-auto px-5 py-4 text-sm leading-relaxed text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DrawerBody.displayName = 'HeroUI.Drawer.Body';

export function DrawerFooter({ children, className = '', ...props }) {
  return (
    <div
      data-slot="drawer-footer"
      className={`flex items-center justify-end gap-2 border-t border-[var(--border)] px-5 py-3 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

DrawerFooter.displayName = 'HeroUI.Drawer.Footer';

export function DrawerCloseTrigger({ children, className = '', onClick, ...props }) {
  const ctx = useContext(DrawerContext);

  return (
    <button
      type="button"
      aria-label="Close drawer"
      data-slot="drawer-close-trigger"
      onClick={(e) => {
        ctx.setOpen(false);
        onClick?.(e);
      }}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--sunken)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
      {...props}
    >
      {children || <X className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}

DrawerCloseTrigger.displayName = 'HeroUI.Drawer.CloseTrigger';

const HeroUiDrawer = Object.assign(DrawerRoot, {
  Trigger: DrawerTrigger,
  Backdrop: DrawerBackdrop,
  Content: DrawerContent,
  Dialog: DrawerDialog,
  Header: DrawerHeader,
  Heading: DrawerHeading,
  Body: DrawerBody,
  Footer: DrawerFooter,
  Handle: DrawerHandle,
  CloseTrigger: DrawerCloseTrigger,
});

export default HeroUiDrawer;
