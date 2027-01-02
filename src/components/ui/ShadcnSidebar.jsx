import * as React from "react";
import { PanelLeftIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const SIDEBAR_WIDTH = "14rem";
const SIDEBAR_WIDTH_ICON = "3.25rem";

const SidebarContext = React.createContext(null);

export function useSidebar() {
  const ctx = React.useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebar must be used within <SidebarProvider>.");
  return ctx;
}

export function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange,
  className,
  style,
  children,
  ...props
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : uncontrolledOpen;

  const setOpen = React.useCallback(
    (next) => {
      const value = typeof next === "function" ? next(open) : next;
      if (!isControlled) setUncontrolledOpen(value);
      onOpenChange?.(value);
    },
    [isControlled, onOpenChange, open]
  );

  const toggleSidebar = React.useCallback(() => {
    setOpen((prev) => !prev);
  }, [setOpen]);

  const state = open ? "expanded" : "collapsed";

  const value = React.useMemo(
    () => ({ state, open, setOpen, toggleSidebar }),
    [state, open, setOpen, toggleSidebar]
  );

  return (
    <SidebarContext.Provider value={value}>
      <div
        data-slot="sidebar-wrapper"
        data-state={state}
        style={{
          "--sidebar-width": SIDEBAR_WIDTH,
          "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
          ...style,
        }}
        className={cn(
          "group/sidebar-wrapper flex h-full w-full overflow-hidden bg-[var(--bg,#FFFFFF)] text-[var(--text-primary,#0A0A0A)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  );
}

export function Sidebar({
  side = "left",
  collapsible = "icon",
  className,
  children,
  ...props
}) {
  const { state } = useSidebar();
  const collapsed = collapsible === "icon" && state === "collapsed";

  return (
    <aside
      data-slot="sidebar"
      data-state={state}
      data-side={side}
      data-collapsible={collapsed ? collapsible : ""}
      style={{
        width:
          collapsible === "offcanvas" && state === "collapsed"
            ? 0
            : collapsed
              ? "var(--sidebar-width-icon)"
              : "var(--sidebar-width)",
      }}
      className={cn(
        "flex h-full shrink-0 flex-col overflow-hidden bg-[var(--elevated,#FAFAFA)] text-[var(--text-primary,#0A0A0A)]",
        side === "left"
          ? "border-r border-[var(--border,#E5E5E5)]"
          : "order-last border-l border-[var(--border,#E5E5E5)]",
        className
      )}
      {...props}
    >
      {children}
    </aside>
  );
}

export function SidebarTrigger({ className, onClick, ...props }) {
  const { toggleSidebar, open } = useSidebar();
  return (
    <button
      type="button"
      data-slot="sidebar-trigger"
      aria-label="Toggle sidebar"
      aria-expanded={open}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) toggleSidebar();
      }}
      className={cn(
        "inline-flex size-7 items-center justify-center rounded-md text-[var(--text-secondary,#525252)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] hover:text-[var(--text-primary,#0A0A0A)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    >
      <PanelLeftIcon className="size-4" aria-hidden="true" />
      <span className="sr-only">Toggle Sidebar</span>
    </button>
  );
}

export function SidebarInset({ className, ...props }) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn("relative flex min-w-0 flex-1 flex-col bg-[var(--bg,#FFFFFF)]", className)}
      {...props}
    />
  );
}

export function SidebarHeader({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

export function SidebarFooter({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn("mt-auto flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

export function SidebarSeparator({ className, ...props }) {
  return (
    <div
      role="separator"
      data-slot="sidebar-separator"
      className={cn("mx-2 h-px bg-[var(--border,#E5E5E5)]", className)}
      {...props}
    />
  );
}

export function SidebarContent({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn("flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-2", className)}
      {...props}
    />
  );
}

export function SidebarGroup({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-group"
      className={cn("flex w-full min-w-0 flex-col gap-1", className)}
      {...props}
    />
  );
}

export function SidebarGroupLabel({ className, ...props }) {
  const { state } = useSidebar();
  if (state === "collapsed") return null;
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn(
        "flex h-7 items-center px-2 text-xs font-semibold text-[var(--text-subtle,#737373)]",
        className
      )}
      {...props}
    />
  );
}

export function SidebarGroupContent({ className, ...props }) {
  return <div data-slot="sidebar-group-content" className={cn("w-full text-sm", className)} {...props} />;
}

export function SidebarMenu({ className, ...props }) {
  return (
    <ul
      data-slot="sidebar-menu"
      className={cn("flex w-full min-w-0 flex-col gap-0.5", className)}
      {...props}
    />
  );
}

export function SidebarMenuItem({ className, ...props }) {
  return <li data-slot="sidebar-menu-item" className={cn("relative", className)} {...props} />;
}

export function SidebarMenuButton({
  isActive = false,
  className,
  children,
  ...props
}) {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";

  return (
    <button
      type="button"
      data-slot="sidebar-menu-button"
      data-active={isActive ? "true" : undefined}
      className={cn(
        "flex h-8 w-full items-center gap-2 overflow-hidden rounded-md px-2 text-left text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
        isActive
          ? "bg-[var(--sunken,#F5F5F5)] font-semibold text-[var(--component-accent,#007AFF)]"
          : "text-[var(--text-secondary,#525252)] hover:bg-[var(--sunken,#F5F5F5)] hover:text-[var(--text-primary,#0A0A0A)]",
        collapsed && "justify-center px-0 [&>span]:hidden",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function SidebarRail({ className, ...props }) {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      type="button"
      aria-label="Toggle Sidebar"
      data-slot="sidebar-rail"
      tabIndex={-1}
      onClick={toggleSidebar}
      className={cn("hidden", className)}
      {...props}
    />
  );
}

export default Sidebar;
