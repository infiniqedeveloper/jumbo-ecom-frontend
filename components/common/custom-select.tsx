"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Plus, type LucideIcon } from "lucide-react";

import CloseIcon from "@/components/common/close-icon";
import {
  getOverlayLayerClassName,
  type OverlayLayer,
} from "@/components/common/overlay-layer";
import SearchInput from "@/components/common/search-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
  icon?: string;
  color?: string;
}

interface IProps {
  options: SelectOption[];
  isClearable?: boolean;
  size?: "default" | "sm" | "xs";
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  renderOption?: (option: SelectOption) => ReactNode;
  renderTriggerOption?: (option: SelectOption) => ReactNode;
  isSelectedHighlighted?: boolean;
  isSearchable?: boolean;
  searchPlaceholder?: string;
  menuFooter?: ReactNode;
  searchAction?: ReactNode;
  onCreate?: (query: string) => void;
  canCreate?: (query: string) => boolean;
  createOptionLabel?: (query: string) => ReactNode;
  icon?: LucideIcon;
  overlayLayer?: OverlayLayer;
  contentClassName?: string;
}

export function SelectTriggerLabel({
  placeholder,
  children,
}: {
  placeholder: string;
  children: ReactNode;
}) {
  return (
    <span className="relative block w-full min-w-0">
      <span
        className="invisible flex min-h-6 items-center whitespace-nowrap"
        aria-hidden
      >
        {placeholder}
      </span>
      <span className="absolute inset-0 flex min-w-0 items-center overflow-hidden">
        <span className="min-w-0 truncate whitespace-nowrap">{children}</span>
      </span>
    </span>
  );
}

const triggerClassName = {
  default: cn(
    "relative w-full min-w-0 max-w-full min-h-[44px] cursor-pointer justify-between overflow-hidden rounded-[10px] border-border bg-background px-3.5 py-2.5 text-base text-foreground shadow-sm outline-none transition-all [&_[data-slot=select-value]]:line-clamp-none",
    "data-[size=default]:h-auto",
    "sm:min-h-0 sm:px-4 sm:py-[10px] sm:text-[13.5px]",
    "md:text-sm",
    "lg:px-[18px]",
    "focus:border-brand-primary focus:outline-none focus:ring-0",
    "focus-visible:border-brand-primary focus-visible:ring-0",
    "data-placeholder:text-muted-foreground",
    "data-popup-open:border-brand-primary",
    "disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100",
  ),
  sm: cn(
    "relative h-8 min-h-8 w-full min-w-0 max-w-full cursor-pointer justify-between overflow-hidden rounded-[10px] border-border bg-background px-2 py-0 text-sm text-foreground shadow-sm outline-none transition-all [&_[data-slot=select-value]]:line-clamp-none",
    "data-[size=sm]:h-8",
    "sm:min-h-8 sm:px-2 sm:py-0 sm:text-sm",
    "md:text-sm",
    "lg:px-2",
    "focus:border-brand-primary focus:outline-none focus:ring-0",
    "focus-visible:border-brand-primary focus-visible:ring-0",
    "data-placeholder:text-muted-foreground",
    "data-popup-open:border-brand-primary",
    "disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100",
  ),
  xs: cn(
    "relative h-7 min-h-7 w-full min-w-0 max-w-full cursor-pointer justify-between overflow-hidden rounded-[10px] border-border bg-background px-2 py-0 text-xs text-foreground shadow-sm outline-none transition-all [&_[data-slot=select-value]]:line-clamp-none [&_svg:not([class*='size-'])]:size-3.5",
    "data-[size=xs]:h-7",
    "sm:min-h-7 sm:px-2 sm:py-0 sm:text-xs",
    "focus:border-brand-primary focus:outline-none focus:ring-0",
    "focus-visible:border-brand-primary focus-visible:ring-0",
    "data-placeholder:text-muted-foreground",
    "data-popup-open:border-brand-primary",
    "disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100",
  ),
} as const;

export default function CustomSelect({
  options,
  isClearable = false,
  size = "default",
  value,
  defaultValue = null,
  onValueChange,
  placeholder = "e.g., Option",
  disabled = false,
  name,
  id,
  className,
  renderOption,
  renderTriggerOption,
  isSelectedHighlighted = false,
  isSearchable = true,
  searchPlaceholder = "Search...",
  menuFooter,
  searchAction,
  onCreate,
  canCreate,
  createOptionLabel,
  icon: Icon,
  overlayLayer = "content",
  contentClassName,
}: IProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | null>(
    defaultValue,
  );
  const [searchInput, setSearchInput] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentValue = (isControlled ? value : internalValue) ?? null;
  const visibleOptions = useMemo(() => {
    const query = searchInput.trim().toLowerCase();

    if (!isSearchable || !query) return options;

    return options.filter(
      (option) =>
        option.label.toLowerCase().includes(query) ||
        (option.description?.toLowerCase().includes(query) ?? false),
    );
  }, [isSearchable, options, searchInput]);
  const showClear = Boolean(isClearable && currentValue && !disabled);
  const isHighlighted = Boolean(isSelectedHighlighted && currentValue);

  const handleValueChange = (next: string | null) => {
    setInternalValue(next);
    onValueChange?.(next);
  };

  const handleClear = () => {
    handleValueChange(null);
  };

  const handleOpenChange = (open: boolean) => {
    setIsMenuOpen(open);
    if (open || !isSearchable) return;

    setSearchInput("");
  };

  const query = searchInput.trim();
  const showCreateOption = Boolean(
    onCreate &&
      query &&
      visibleOptions.length === 0 &&
      (canCreate?.(query) ?? true),
  );

  const handleCreate = () => {
    if (!onCreate || !query || canCreate?.(query) === false) return;

    onCreate(query);
    setIsMenuOpen(false);
    setSearchInput("");
  };

  const optionItems = visibleOptions.map((option) => (
    <SelectItem
      key={option.value}
      value={option.value}
      disabled={option.disabled}
      className="cursor-pointer rounded-md py-2 data-disabled:cursor-not-allowed"
    >
      {renderOption ? renderOption(option) : option.label}
    </SelectItem>
  ));

  return (
    <div className={cn("relative min-w-0 max-w-full", className)}>
    <Select
      value={currentValue}
      open={isMenuOpen}
      onValueChange={handleValueChange}
      onOpenChange={handleOpenChange}
      disabled={disabled}
      name={name}
      items={options}
    >
      <SelectTrigger
        id={id}
        size={size}
        className={cn(
          triggerClassName[size],
          showClear && "[&>svg]:invisible",
          isHighlighted &&
            "border-brand-primary bg-brand-primary/10 text-foreground [&_svg]:text-brand-primary",
        )}
      >
        {Icon ? (
          <span className="inline-flex shrink-0" aria-hidden>
            <Icon
              className={cn(
                "size-4",
                isHighlighted ? "text-brand-primary" : "text-muted-foreground",
              )}
            />
          </span>
        ) : null}
        <SelectValue placeholder={placeholder}>
          {() => {
            const option = options.find((item) => item.value === currentValue);
            const renderSelectedOption = renderTriggerOption ?? renderOption;
            const content = option ? (
              renderSelectedOption ? (
                renderSelectedOption(option)
              ) : (
                option.label
              )
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            );

            return (
              <SelectTriggerLabel placeholder={placeholder}>
                {content}
              </SelectTriggerLabel>
            );
          }}
        </SelectValue>
      </SelectTrigger>
      {isSearchable || menuFooter || searchAction ? (
        <SelectPrimitive.Portal>
          <SelectPrimitive.Positioner
            align="start"
            alignItemWithTrigger={false}
            side="bottom"
            sideOffset={4}
            className={cn("isolate", getOverlayLayerClassName(overlayLayer))}
          >
            <SelectPrimitive.Popup
              className="relative isolate z-50 flex max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) flex-col overflow-hidden rounded-[10px] bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
            >
              {isSearchable || searchAction ? (
                <div className="flex items-center gap-2 border-b border-border bg-popover p-2">
                  {isSearchable ? (
                    <div
                      className="min-w-0 flex-1"
                      onPointerDown={(event) => event.stopPropagation()}
                      onKeyDown={(event) => event.stopPropagation()}
                    >
                      <SearchInput
                        size="sm"
                        value={searchInput}
                        onValueChange={setSearchInput}
                        placeholder={searchPlaceholder}
                      />
                    </div>
                  ) : (
                    <div className="min-w-0 flex-1" />
                  )}
                  {searchAction}
                </div>
              ) : null}
              <div className={cn("max-h-60 overflow-y-auto p-1", contentClassName)}>
                {showCreateOption ? (
                  <button
                    type="button"
                    className="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-left text-sm font-medium text-brand-primary hover:bg-muted"
                    onPointerDown={(event) => event.preventDefault()}
                    onClick={handleCreate}
                  >
                    <Plus className="size-3.5 shrink-0" aria-hidden />
                    <span className="truncate">
                      {createOptionLabel?.(query) ?? `Create "${query}"`}
                    </span>
                  </button>
                ) : visibleOptions.length === 0 ? (
                  <p className="px-2 py-3 text-center text-xs text-muted-foreground">
                    {options.length === 0 ? "No Options" : "No results"}
                  </p>
                ) : (
                  <SelectPrimitive.List>{optionItems}</SelectPrimitive.List>
                )}
              </div>
              {menuFooter ? (
                <div
                  className="sticky bottom-0 shrink-0 border-t border-border bg-popover p-2"
                  onPointerDown={(event) => event.stopPropagation()}
                  onKeyDown={(event) => event.stopPropagation()}
                >
                  {menuFooter}
                </div>
              ) : null}
            </SelectPrimitive.Popup>
          </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
      ) : (
        <SelectContent
          align="start"
          alignItemWithTrigger={false}
          positionerClassName={getOverlayLayerClassName(overlayLayer)}
          className={cn("rounded-[10px]", contentClassName)}
        >
          {visibleOptions.length === 0 ? (
            <p className="px-2 py-3 text-center text-xs text-muted-foreground">
              No Options
            </p>
          ) : (
            optionItems
          )}
        </SelectContent>
      )}
    </Select>
    {showClear ? (
      <CloseIcon
        onClick={handleClear}
        className={cn(
          "top-1/2 z-10 -translate-y-1/2",
          size === "default" ? "right-2 size-7" : "right-1 size-6",
        )}
        aria-label="Clear selection"
      />
    ) : null}
    </div>
  );
}
