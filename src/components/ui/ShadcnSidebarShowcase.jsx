import * as React from "react";
import { BookOpenIcon, CatIcon, LayersIcon, SlidersHorizontalIcon } from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "./ShadcnSidebar";

const NAV_ITEMS = [
  { id: "components", label: "Components", icon: LayersIcon },
  { id: "cats", label: "Cat index", icon: CatIcon },
  { id: "notes", label: "Notes", icon: BookOpenIcon },
  { id: "controls", label: "Controls", icon: SlidersHorizontalIcon },
];

export default function ShadcnSidebarShowcase() {
  const [active, setActive] = React.useState("cats");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="h-64 w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border,#E5E5E5)]">
        <SidebarProvider defaultOpen>
          <Sidebar collapsible="icon">
            <SidebarHeader>
              <div className="flex h-7 items-center px-2 text-sm font-semibold text-[var(--text-primary,#0A0A0A)]">
                Flawik
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Library</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
                      <SidebarMenuItem key={id}>
                        <SidebarMenuButton
                          isActive={active === id}
                          onClick={() => setActive(id)}
                          title={label}
                        >
                          <Icon aria-hidden="true" />
                          <span>{label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <header className="flex h-11 items-center gap-2 border-b border-[var(--border,#E5E5E5)] px-3">
              <SidebarTrigger />
              <span className="text-sm font-semibold text-[var(--text-primary,#0A0A0A)] capitalize">
                {active}
              </span>
            </header>
            <div className="flex flex-1 items-center justify-center p-4 text-sm text-[var(--text-secondary,#525252)]">
              Toggle the rail button to collapse icons.
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  );
}
