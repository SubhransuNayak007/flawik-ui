import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { Command as CommandPrimitive } from "cmdk";
import {
  CheckIcon,
  ChevronsUpDownIcon,
  LoaderIcon,
  SearchIcon
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import {
  useCallback,
  useEffect,
  useRef,
  useState
} from "react";
import SmoothButton from "../smooth-button";
const slotProps = { asChild: true };
const Popover = ({
  ...props
}) => <PopoverPrimitive.Root data-slot="popover" {...props} />;
const PopoverTrigger = ({
  ...props
}) => <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
const PopoverContent = ({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}) => <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
  align={align}
  className={cn(
    "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 overlay-surface z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-(--sui-panel-radius) border bg-popover p-4 text-popover-foreground outline-hidden data-[state=closed]:animate-out data-[state=open]:animate-in",
    className
  )}
  data-slot="popover-content"
  sideOffset={sideOffset}
  {...props}
/>
  </PopoverPrimitive.Portal>;
const Command = ({
  className,
  ...props
}) => <CommandPrimitive
  className={cn(
    "flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground",
    className
  )}
  data-slot="command"
  {...props}
/>;
const CommandInput = ({
  className,
  ...props
}) => <div
  className="flex h-(--sui-control) items-center gap-2 border-b px-3"
  data-slot="command-input-wrapper"
>
    <SearchIcon className="size-4 shrink-0 opacity-50" />
    <CommandPrimitive.Input
  className={cn(
    "flex h-full w-full rounded-md bg-transparent text-base outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:text-muted-foreground/60 md:pointer-fine:text-sm",
    className
  )}
  data-slot="command-input"
  {...props}
/>
  </div>;
const CommandList = ({
  className,
  ...props
}) => <CommandPrimitive.List
  className={cn(
    "max-h-[300px] min-h-[7.5rem] scroll-py-1 overflow-y-auto overflow-x-hidden",
    className
  )}
  data-slot="command-list"
  {...props}
/>;
const CommandEmpty = ({
  ...props
}) => <CommandPrimitive.Empty
  className="py-6 text-center text-sm"
  data-slot="command-empty"
  {...props}
/>;
const CommandGroup = ({
  className,
  ...props
}) => <CommandPrimitive.Group
  className={cn(
    "overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group-heading]]:text-xs",
    className
  )}
  data-slot="command-group"
  {...props}
/>;
const CommandItem = ({
  className,
  ...props
}) => <CommandPrimitive.Item
  className={cn(
    "relative flex pointer-coarse:min-h-(--sui-control-lg) cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden data-[disabled=true]:pointer-events-none data-[selected=true]:bg-foreground/10 data-[disabled=true]:text-muted-foreground/60 data-[selected=true]:text-foreground [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0",
    className
  )}
  data-slot="command-item"
  {...props}
/>;
function Combobox({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  options: staticOptions,
  onSearch,
  searchDebounce = 300,
  placeholder = "Select an option\u2026",
  searchPlaceholder = "Search\u2026",
  emptyText = "No results found.",
  disabled = false,
  className,
  contentClassName,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy
}) {
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = valueProp ?? internalValue;
  const [query, setQuery] = useState("");
  const [asyncOptions, setAsyncOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef(null);
  const hasLoadedInitialRef = useRef(false);
  const displayOptions = onSearch ? asyncOptions : staticOptions ?? [];
  const selectedLabel = (() => {
    const pools = [staticOptions, asyncOptions, displayOptions].filter(
      (list) => Boolean(list?.length)
    );
    for (const pool of pools) {
      const match = pool.find((opt) => opt.value === value);
      if (match) {
        return match.label;
      }
    }
  })();
  const handleSearch = useCallback(
    (searchQuery) => {
      setQuery(searchQuery);
      if (!onSearch) {
        return;
      }
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
      debounceRef.current = setTimeout(async () => {
        setLoading(true);
        try {
          const results = await onSearch(searchQuery);
          setAsyncOptions(results);
        } finally {
          setLoading(false);
        }
      }, searchDebounce);
    },
    [onSearch, searchDebounce]
  );
  useEffect(() => {
    if (!(open && onSearch) || hasLoadedInitialRef.current || loading) {
      return;
    }
    hasLoadedInitialRef.current = true;
    setLoading(true);
    onSearch("").then((results) => {
      setAsyncOptions(results);
    }).finally(() => {
      setLoading(false);
    });
  }, [open, onSearch, loading]);
  useEffect(
    () => () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    },
    []
  );
  const handleSelect = (selectedValue) => {
    const newValue = selectedValue === value ? "" : selectedValue;
    setInternalValue(newValue);
    onValueChange?.(newValue);
    setQuery("");
    setOpen(false);
  };
  const handleOpenChange = (nextOpen) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setQuery("");
    }
  };
  return <Popover onOpenChange={handleOpenChange} open={open}>
      <PopoverTrigger {...slotProps}>
        <SmoothButton
    aria-expanded={open}
    aria-haspopup="listbox"
    aria-label={ariaLabel}
    aria-labelledby={ariaLabelledBy}
    className={cn(
      "h-(--sui-control) w-full justify-between border-input bg-card px-3 text-left font-normal shadow-xs hover:text-primary-foreground [&>span]:min-w-0 [&>span]:flex-1 [&>span]:justify-between",
      !selectedLabel && "text-muted-foreground hover:text-primary-foreground",
      shouldReduceMotion && "!transition-none !duration-0",
      className
    )}
    disabled={disabled}
    role="combobox"
    type="button"
    variant="outline"
  >
          <span
    className={cn(
      "truncate transition-colors",
      !selectedLabel && "text-muted-foreground"
    )}
  >
            {selectedLabel ?? placeholder}
          </span>
          <ChevronsUpDownIcon className="ml-2 size-4 shrink-0 opacity-50 transition-colors" />
        </SmoothButton>
      </PopoverTrigger>
      <PopoverContent
    align="start"
    className={cn(
      "w-[var(--radix-popover-trigger-width)] p-0",
      shouldReduceMotion && "!animate-none !transition-none !duration-0",
      contentClassName
    )}
  >
        <Command shouldFilter={!onSearch}>
          <CommandInput
    onValueChange={handleSearch}
    placeholder={searchPlaceholder}
    value={query}
  />
          <CommandList className="relative">
            {loading ? <div
    aria-busy="true"
    aria-live="polite"
    className="absolute inset-0 z-10 flex min-h-[7.5rem] items-center justify-center bg-popover/80"
  >
                <LoaderIcon className="size-4 animate-spin text-muted-foreground" />
                <span className="ml-2 text-muted-foreground text-sm">
                  Loading…
                </span>
              </div> : null}

            {!loading && <CommandEmpty>{emptyText}</CommandEmpty>}

            {!loading && displayOptions.length > 0 ? <CommandGroup>
                {displayOptions.map((option) => <CommandItem
    disabled={option.disabled}
    key={option.value}
    keywords={[option.label, option.value]}
    onSelect={() => handleSelect(option.value)}
    value={`${option.label} ${option.value}`}
  >
                    <CheckIcon
    className={cn(
      "size-4 shrink-0",
      value === option.value ? "opacity-100" : "opacity-0"
    )}
  />
                    {option.label}
                  </CommandItem>)}
              </CommandGroup> : null}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>;
}
export {
  Combobox as default
};
