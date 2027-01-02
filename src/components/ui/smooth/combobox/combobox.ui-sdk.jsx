import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectInput,
  SelectItem,
  SelectItemIndicator,
  SelectList,
  SelectTrigger,
  SelectValue
} from "@ui-sdk/react/select";
import { Check, ChevronsUpDown } from "lucide-react";
import { useEffect, useState } from "react";
function Combobox({
  "aria-label": ariaLabel,
  "aria-labelledby": labelledBy,
  className,
  contentClassName,
  defaultValue,
  disabled,
  emptyText = "No results found.",
  onSearch,
  onValueChange,
  options,
  placeholder = "Select an option\u2026",
  searchDebounce = 300,
  searchPlaceholder = "Search\u2026",
  value
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState([]);
  const [labels, setLabels] = useState({});
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!(onSearch && open)) {
      return;
    }
    let active = true;
    const timer = setTimeout(
      () => {
        setLoading(true);
        onSearch(query).then(
          (next) => {
            if (!active) {
              return;
            }
            setResults(next);
            setLabels((previous) => ({
              ...previous,
              ...Object.fromEntries(
                next.map((option) => [option.value, option.label])
              )
            }));
          },
          () => {
            if (active) {
              setResults([]);
            }
          }
        ).finally(() => {
          if (active) {
            setLoading(false);
          }
        });
      },
      query ? searchDebounce : 0
    );
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [onSearch, open, query, searchDebounce]);
  const entries = onSearch ? results : options ?? [];
  return <Select
    defaultValue={defaultValue || void 0}
    disabled={disabled}
    filter={onSearch ? () => true : void 0}
    itemToLabel={(selected) => entries.find((item) => item.value === selected)?.label ?? labels[selected] ?? selected}
    onOpenChange={setOpen}
    onQueryChange={setQuery}
    onValueChange={(selected) => onValueChange?.(selected ?? "")}
    placeholder={placeholder}
    value={value === "" ? null : value}
  >
      <SelectTrigger
    aria-label={ariaLabel}
    aria-labelledby={labelledBy}
    className={cn(
      "state-transition focus-ring flex h-(--sui-control) w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-card px-3 text-sm shadow-xs outline-none hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50 data-placeholder:text-muted-foreground",
      className
    )}
  >
        <SelectValue className="truncate" />
        <ChevronsUpDown aria-hidden="true" className="size-4 shrink-0" />
      </SelectTrigger>
      <SelectContent
    className={cn(
      "overlay-surface z-50 w-(--anchor-width) max-w-[calc(100vw-1rem)] rounded-(--sui-panel-radius) border border-border bg-popover p-1.5 text-popover-foreground",
      contentClassName
    )}
    sideOffset={6}
  >
        <SelectInput
    aria-label={searchPlaceholder}
    className="focus-ring h-10 w-full rounded-md bg-muted px-3 text-base outline-none md:pointer-fine:text-sm"
    placeholder={searchPlaceholder}
  />
        {loading ? <p className="px-3 py-2 text-sm" role="status">
            Loading options…
          </p> : <SelectEmpty className="px-3 py-2 text-sm empty:hidden">
            {emptyText}
          </SelectEmpty>}
        <SelectList className="max-h-60 overflow-y-auto overscroll-contain">
          {entries.map((option) => <SelectItem
    className="flex min-h-(--sui-control) pointer-coarse:min-h-(--sui-control-lg) items-center justify-between rounded-sm px-3 text-sm data-highlighted:bg-muted data-highlighted:text-foreground data-disabled:opacity-50"
    disabled={option.disabled}
    key={option.value}
    label={option.label}
    value={option.value}
  >
              {option.label}
              <SelectItemIndicator>
                <Check aria-hidden="true" className="size-4" />
              </SelectItemIndicator>
            </SelectItem>)}
        </SelectList>
      </SelectContent>
    </Select>;
}
export {
  Combobox as default
};
