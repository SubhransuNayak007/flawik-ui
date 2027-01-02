import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger
} from "@ui-sdk/react/combobox";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
const preserveTouchClick = (event) => {
  if (event.pointerType === "touch") {
    event.stopPropagation();
  }
};
function ResponsiveCombobox({
  className,
  defaultValue,
  label,
  name,
  onValueChange,
  options,
  placeholder = "Search options\u2026",
  presentation = "auto",
  required,
  value
}) {
  return <div className={cn("min-w-0", className)}>
      <Combobox
    defaultValue={defaultValue}
    itemToLabel={(optionValue) => options.find((option) => option.value === optionValue)?.label ?? optionValue}
    name={name}
    onValueChange={onValueChange}
    presentation={presentation}
    required={required}
    value={value}
  >
        <ComboboxLabel className="mb-1.5 block font-medium text-foreground text-sm">
          {label}
        </ComboboxLabel>
        <div className="focus-ring-within state-transition flex h-(--sui-control) items-center rounded-md border border-input bg-card shadow-xs">
          <ComboboxInput
    className="h-full w-full min-w-0 flex-1 rounded-l-md bg-transparent px-3 text-base text-foreground outline-none placeholder:text-muted-foreground md:pointer-fine:text-sm"
    placeholder={placeholder}
  />
          <ComboboxTrigger
    aria-label={`Show options for ${label}`}
    onPointerDownCapture={preserveTouchClick}
    className="state-transition ml-auto grid h-full w-(--sui-control) shrink-0 place-items-center rounded-r-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground"
  >
            <ChevronsUpDownIcon aria-hidden="true" className="size-4" />
          </ComboboxTrigger>
        </div>
        <ComboboxContent
    className={cn(
      "group/sheet overlay-surface focus-ring m-0 w-(--anchor-width) max-w-[calc(100vw-1rem)] overflow-hidden rounded-(--sui-panel-radius) border border-border bg-popover p-1.5 text-popover-foreground outline-none [--list-height:calc(var(--available-height,18rem)-0.875rem)] focus-visible:ring-inset",
      "data-[presentation=sheet]:flex data-[presentation=sheet]:h-[min(22rem,calc(var(--visual-viewport-height,100dvh)/2))] data-[presentation=sheet]:w-full data-[presentation=sheet]:max-w-none data-[presentation=sheet]:flex-col data-[presentation=sheet]:rounded-b-none data-[presentation=sheet]:p-3",
      "motion-safe:data-[presentation=popover]:transition-[opacity,translate] motion-safe:data-[presentation=popover]:duration-[var(--combobox-enter,200ms)] motion-safe:data-[presentation=popover]:[transition-timing-function:cubic-bezier(.23,1,.32,1)]",
      "motion-safe:data-[presentation=popover]:data-ending-style:translate-y-1 motion-safe:data-[presentation=popover]:data-starting-style:translate-y-1 motion-safe:data-[presentation=popover]:data-ending-style:opacity-0 motion-safe:data-[presentation=popover]:data-starting-style:opacity-0 motion-safe:data-[presentation=popover]:data-ending-style:duration-[var(--combobox-exit,140ms)]"
    )}
    collisionPadding={12}
    sideOffset={6}
  >
          <ComboboxEmpty className="px-3 py-4 text-muted-foreground text-sm empty:hidden">
            No options found.
          </ComboboxEmpty>
          <ComboboxList className="max-h-[min(16rem,var(--list-height,16rem))] overflow-y-auto overscroll-contain group-data-[presentation=sheet]/sheet:max-h-none group-data-[presentation=sheet]/sheet:min-h-0 group-data-[presentation=sheet]/sheet:flex-1">
            {options.map((option) => <ComboboxItem
    className="flex min-h-(--sui-control) pointer-coarse:min-h-(--sui-control-lg) items-center justify-between gap-3 rounded-sm px-3 text-sm data-highlighted:bg-muted data-highlighted:text-foreground data-disabled:opacity-50"
    disabled={option.disabled}
    key={option.value}
    label={option.label}
    onPointerDownCapture={preserveTouchClick}
    value={option.value}
  >
                {option.label}
                <ComboboxItemIndicator>
                  <CheckIcon aria-hidden="true" className="size-4" />
                </ComboboxItemIndicator>
              </ComboboxItem>)}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>;
}
export {
  ResponsiveCombobox as default
};
