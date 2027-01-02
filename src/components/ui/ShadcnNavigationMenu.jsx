import * as React from "react";
import { ChevronDownIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const NavContext = React.createContext(null);
const NavItemContext = React.createContext(null);

export const navigationMenuTriggerStyle =
  "group inline-flex h-9 w-max items-center justify-center rounded-md bg-[var(--surface,#FFFFFF)] px-3.5 py-2 text-sm font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors outline-none hover:bg-[var(--sunken,#F5F5F5)] data-[state=open]:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:pointer-events-none disabled:opacity-50";

export function NavigationMenu({ className, children, ...props }) {
  const [activeId, setActiveId] = React.useState(null);
  const rootRef = React.useRef(null);

  React.useEffect(() => {
    if (!activeId) return;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setActiveId(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveId(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeId]);

  return (
    <NavContext.Provider value={{ activeId, setActiveId }}>
      <nav
        ref={rootRef}
        aria-label="Primary navigation"
        data-slot="navigation-menu"
        className={cn(
          "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
          className
        )}
        {...props}
      >
        {children}
      </nav>
    </NavContext.Provider>
  );
}

export function NavigationMenuList({ className, ...props }) {
  return (
    <ul
      data-slot="navigation-menu-list"
      className={cn("flex flex-1 list-none items-center justify-center gap-1", className)}
      {...props}
    />
  );
}

export function NavigationMenuItem({ className, children, ...props }) {
  const id = React.useId();
  return (
    <NavItemContext.Provider value={{ id }}>
      <li data-slot="navigation-menu-item" className={cn("relative", className)} {...props}>
        {children}
      </li>
    </NavItemContext.Provider>
  );
}

export function NavigationMenuTrigger({ className, children, ...props }) {
  const { activeId, setActiveId } = React.useContext(NavContext);
  const { id } = React.useContext(NavItemContext);
  const open = activeId === id;

  return (
    <button
      type="button"
      data-slot="navigation-menu-trigger"
      data-state={open ? "open" : "closed"}
      aria-expanded={open}
      onClick={() => setActiveId(open ? null : id)}
      className={cn(navigationMenuTriggerStyle, className)}
      {...props}
    >
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        className={cn(
          "ml-1 size-3.5 text-[var(--text-subtle,#737373)] transition-transform duration-200",
          open && "rotate-180"
        )}
      />
    </button>
  );
}

export function NavigationMenuContent({ className, children, ...props }) {
  const { activeId } = React.useContext(NavContext);
  const { id } = React.useContext(NavItemContext);
  if (activeId !== id) return null;

  return (
    <div
      data-slot="navigation-menu-content"
      className={cn(
        "absolute top-full left-0 z-50 mt-2 w-64 rounded-md border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-2 text-[var(--text-primary,#0A0A0A)] shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function NavigationMenuLink({ className, active = false, ...props }) {
  return (
    <a
      data-slot="navigation-menu-link"
      data-active={active || undefined}
      className={cn(
        "flex flex-col gap-1 rounded-sm p-2 text-sm text-[var(--text-primary,#0A0A0A)] transition-colors outline-none hover:bg-[var(--sunken,#F5F5F5)] data-[active=true]:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    />
  );
}

export function NavigationMenuViewport() {
  return null;
}

export function NavigationMenuIndicator() {
  return null;
}

export default NavigationMenu;
