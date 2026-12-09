"use client";

import {
  useMemo,
  useState,
  type ReactNode,
  type UIEvent,
} from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { Loader2, Plus } from "lucide-react";

import CloseIcon from "@/components/common/close-icon";
import {
  getOverlayLayerClassName,
  type OverlayLayer,
} from "@/components/common/overlay-layer";
import {
  SelectTriggerLabel,
  type SelectOption,
} from "@/components/common/custom-select";
import SearchInput from "@/components/common/search-input";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const LOAD_MORE_OFFSET_PX = 48;

interface IProps {
  options: SelectOption[];
  isClearable?: boolean;
  size?: "default" | "sm";
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  onSearchChange?: (search: string) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  renderOption?: (option: SelectOption) => ReactNode;
  renderTriggerOption?: (option: SelectOption) => ReactNode;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  isLoading?: boolean;
  onLoadMore?: () => void;
  selectedOption?: SelectOption | null;
  menuFooter?: ReactNode;
  searchAction?: ReactNode;
  onCreate?: (query: string) => void;
  canCreate?: (query: string) => boolean;
  createOptionLabel?: (query: string) => ReactNode;
  overlayLayer?: OverlayLayer;
}

const triggerClassName = {
  default: cn(
    "relative w-full min-w-0 max-w-full min-h-[44px] cursor-pointer justify-between overflow-hidden rounded-[10px] border-border bg-background px-3.5 py-2.5 text-base text-foreground shadow-sm outline-none transition-all",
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
    "relative h-8 min-h-8 w-full min-w-0 max-w-full cursor-pointer justify-between overflow-hidden rounded-[10px] border-border bg-background px-2 py-0 text-sm text-foreground shadow-sm outline-none transition-all",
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
} as const;

export default function InfiniteCustomSelect({
  options,
  isClearable = false,
  size = "default",
  value,
  defaultValue = null,
  onValueChange,
  placeholder = "e.g., Option",
  searchPlaceholder = "Search...",
  onSearchChange,
  disabled = false,
  name,
  id,
  className,
  renderOption,
  renderTriggerOption,
  hasNextPage = false,
  isFetchingNextPage = false,
  isLoading = false,
  onLoadMore,
  selectedOption = null,
  menuFooter,
  searchAction,
  onCreate,
  canCreate,
  createOptionLabel,
  overlayLayer = "content",
}: IProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | null>(
    defaultValue,
  );
  const [searchInput, setSearchInput] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cachedSelected, setCachedSelected] = useState<SelectOption | null>(
    selectedOption,
  );
  const [cachedSelectionKey, setCachedSelectionKey] = useState<string | null>(
    null,
  );
  const currentValue = isControlled ? value : internalValue;
  const showClear = Boolean(isClearable && currentValue && !disabled);
  const canLoadMore = Boolean(hasNextPage && !isFetchingNextPage && onLoadMore);
  const selectedFromOptions = options.find(
    (option) => option.value === currentValue,
  );

  const items = useMemo(() => {
    if (
      cachedSelected &&
      currentValue === cachedSelected.value &&
      !options.some((option) => option.value === cachedSelected.value)
    ) {
      return [cachedSelected, ...options];
    }

    return options;
  }, [cachedSelected, currentValue, options]);

  const nextCached =
    selectedFromOptions ??
    (selectedOption?.value === currentValue ? selectedOption : null);
  const nextCachedKey = nextCached
    ? `${nextCached.value}\0${nextCached.label}\0${nextCached.color ?? ""}`
    : "";

  if (cachedSelectionKey !== nextCachedKey) {
    setCachedSelectionKey(nextCachedKey);

    if (nextCached) {
      setCachedSelected((current) => {
        if (
          current?.value === nextCached.value &&
          current.label === nextCached.label &&
          current.icon === nextCached.icon &&
          current.color === nextCached.color
        ) {
          return current;
        }

        return nextCached;
      });
    }
  }

  const handleSearchInputChange = (value: string) => {
    setSearchInput(value);
    onSearchChange?.(value.trim());
  };

  const handleValueChange = (next: string | null) => {
    if (next && options.find((option) => option.value === next)?.disabled) {
      return;
    }

    if (!isControlled) {
      setInternalValue(next);
    }
    onValueChange?.(next);
  };

  const handleClear = () => {
    handleValueChange(null);
    setCachedSelected(null);
  };

  const handleOpenChange = (open: boolean) => {
    setIsMenuOpen(open);
    if (open) return;

    setSearchInput("");
    onSearchChange?.("");
  };

  const query = searchInput.trim();
  const showCreateOption = Boolean(
    onCreate &&
      query &&
      !isLoading &&
      options.length === 0 &&
      (canCreate?.(query) ?? true),
  );

  const handleCreate = () => {
    if (!onCreate || !query || canCreate?.(query) === false) return;

    onCreate(query);
    setIsMenuOpen(false);
    setSearchInput("");
    onSearchChange?.("");
  };

  const handleListScroll = (event: UIEvent<HTMLDivElement>) => {
    if (!canLoadMore) return;

    const target = event.currentTarget;
    const distanceFromBottom =
      target.scrollHeight - target.scrollTop - target.clientHeight;

    if (distanceFromBottom <= LOAD_MORE_OFFSET_PX) {
      onLoadMore?.();
    }
  };

  const resolveSelectedOption = (selected: string | null) => {
    return (
      options.find((option) => option.value === selected) ??
      (cachedSelected?.value === selected ? cachedSelected : undefined)
    );
  };

  return (
    <div className={cn("relative min-w-0 max-w-full", className)}>
      <Select
        value={currentValue}
        open={isMenuOpen}
        onValueChange={handleValueChange}
        onOpenChange={handleOpenChange}
        disabled={disabled}
        name={name}
        items={items}
      >
        <SelectTrigger
          id={id}
          size={size}
          className={cn(
            triggerClassName[size],
            showClear && "[&>svg]:invisible",
          )}
        >
          <SelectValue placeholder={placeholder}>
            {(selected: string | null) => {
              const option = resolveSelectedOption(selected);
              const content = option
                ? renderTriggerOption
                  ? renderTriggerOption(option)
                  : renderOption
                    ? renderOption(option)
                    : option.label
                : placeholder;

              return (
                <SelectTriggerLabel placeholder={placeholder}>
                  {content}
                </SelectTriggerLabel>
              );
            }}
          </SelectValue>
        </SelectTrigger>

        <SelectPrimitive.Portal>
          <SelectPrimitive.Positioner
            align="start"
            alignItemWithTrigger={false}
            side="bottom"
            sideOffset={4}
            className={cn("isolate", getOverlayLayerClassName(overlayLayer))}
          >
            <SelectPrimitive.Popup
              data-slot="select-content"
              className="relative isolate z-50 flex max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) flex-col overflow-hidden rounded-[10px] bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
            >
              <div className="flex items-center gap-2 border-b border-border bg-popover p-2">
                <div
                  className="min-w-0 flex-1"
                  onPointerDown={(event) => event.stopPropagation()}
                  onKeyDown={(event) => event.stopPropagation()}
                >
                  <SearchInput
                    size="sm"
                    value={searchInput}
                    onValueChange={handleSearchInputChange}
                    placeholder={searchPlaceholder}
                  />
                </div>
                {searchAction}
              </div>

              <div
                className="max-h-60 overflow-y-auto p-1"
                onScroll={handleListScroll}
              >
                {isLoading && options.length === 0 ? (
                  <div className="flex items-center justify-center py-4">
                    <Loader2
                      className="size-4 animate-spin text-muted-foreground"
                      aria-label="Loading"
                    />
                  </div>
                ) : null}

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
                ) : null}

                {!isLoading && options.length === 0 && !showCreateOption ? (
                  <p className="px-2 py-3 text-center text-xs text-muted-foreground">
                    No results
                  </p>
                ) : null}

                <SelectPrimitive.List>
                  {options.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      disabled={option.disabled}
                      className={cn(
                        "rounded-md py-2",
                        option.disabled
                          ? "cursor-not-allowed opacity-50"
                          : "cursor-pointer",
                      )}
                    >
                      {renderOption ? renderOption(option) : option.label}
                    </SelectItem>
                  ))}
                </SelectPrimitive.List>

                {isFetchingNextPage ? (
                  <div className="flex items-center justify-center py-2">
                    <Loader2
                      className="size-4 animate-spin text-muted-foreground"
                      aria-label="Loading more"
                    />
                  </div>
                ) : null}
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
      </Select>
      {showClear ? (
        <CloseIcon
          onClick={handleClear}
          className={cn(
            "top-1/2 z-10 -translate-y-1/2",
            size === "sm" ? "right-1 size-6" : "right-2 size-7",
          )}
          aria-label="Clear selection"
        />
      ) : null}
    </div>
  );
}
