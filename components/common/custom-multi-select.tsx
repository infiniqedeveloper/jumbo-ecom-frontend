"use client";

import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
  type UIEvent,
} from "react";
import { ChevronDown, Loader2, type LucideIcon } from "lucide-react";

import CloseIcon from "@/components/common/close-icon";
import CountBadge from "@/components/common/count-badge";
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
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const SEARCH_DEBOUNCE_MS = 300;
const LOAD_MORE_OFFSET_PX = 48;

interface IProps {
  options: SelectOption[];
  isClearable?: boolean;
  size?: "default" | "sm";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  isSearchable?: boolean;
  searchPlaceholder?: string;
  onSearchChange?: (search: string) => void;
  disabled?: boolean;
  name?: string;
  id?: string;
  className?: string;
  icon?: LucideIcon;
  renderOption?: (option: SelectOption) => ReactNode;
  isSelectedHighlighted?: boolean;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  isLoading?: boolean;
  onLoadMore?: () => void;
  overlayLayer?: OverlayLayer;
}

const shellClassName = {
  default: cn(
    "flex h-10 w-full min-w-0 max-w-full items-center overflow-hidden rounded-lg border border-border bg-background text-sm text-muted-foreground shadow-sm transition-all",
    "focus-within:border-brand-primary",
    "has-data-popup-open:border-brand-primary",
    "has-disabled:cursor-not-allowed has-disabled:border-border has-disabled:bg-muted has-disabled:text-muted-foreground has-disabled:opacity-100",
  ),
  sm: cn(
    "flex h-8 w-full min-w-0 max-w-full items-center overflow-hidden rounded-lg border border-border bg-background text-sm text-muted-foreground shadow-sm transition-all",
    "focus-within:border-brand-primary",
    "has-data-popup-open:border-brand-primary",
    "has-disabled:cursor-not-allowed has-disabled:border-border has-disabled:bg-muted has-disabled:text-muted-foreground has-disabled:opacity-100",
  ),
} as const;

export default function CustomMultiSelect({
  options,
  isClearable = true,
  size = "default",
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "e.g., Option",
  isSearchable = true,
  searchPlaceholder = "Search...",
  onSearchChange,
  disabled = false,
  name,
  id,
  className,
  icon: Icon,
  renderOption,
  isSelectedHighlighted = false,
  hasNextPage = false,
  isFetchingNextPage = false,
  isLoading = false,
  onLoadMore,
  overlayLayer = "content",
}: IProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue);
  const [searchInput, setSearchInput] = useState("");
  const [cachedSelected, setCachedSelected] = useState<SelectOption[]>([]);
  const [cachedSelectionKey, setCachedSelectionKey] = useState<{
    currentValue: string[];
    uniqueOptions: SelectOption[];
  } | null>(null);
  const uniqueOptions = useMemo(() => {
    const seen = new Set<string>();

    return options.filter((option) => {
      if (!option.value || seen.has(option.value)) return false;
      seen.add(option.value);
      return true;
    });
  }, [options]);
  const currentValue = isControlled ? value : internalValue;
  const selectedCount = currentValue.length;
  const showClear = Boolean(isClearable && selectedCount > 0 && !disabled);
  const isHighlighted = Boolean(isSelectedHighlighted && selectedCount > 0);
  const canLoadMore = Boolean(hasNextPage && !isFetchingNextPage && onLoadMore);
  const showSearch = isSearchable;
  const isRemoteSearch = Boolean(onSearchChange);
  const visibleOptions = useMemo(() => {
    const query = searchInput.trim().toLowerCase();

    if (!isSearchable || isRemoteSearch || !query) return uniqueOptions;

    return uniqueOptions.filter((option) =>
      option.label.toLowerCase().includes(query),
    );
  }, [isRemoteSearch, isSearchable, searchInput, uniqueOptions]);
  const selectedLabels = currentValue.map((selectedValue) => {
    return (
      uniqueOptions.find((option) => option.value === selectedValue)?.label ??
      cachedSelected.find((option) => option.value === selectedValue)?.label ??
      selectedValue
    );
  });
  const triggerLabel =
    selectedCount > 0 ? selectedLabels.join(", ") : placeholder;

  useEffect(() => {
    if (!showSearch || !onSearchChange) return;

    const timer = window.setTimeout(() => {
      onSearchChange?.(searchInput.trim());
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [onSearchChange, searchInput, showSearch]);

  if (
    cachedSelectionKey?.currentValue !== currentValue ||
    cachedSelectionKey.uniqueOptions !== uniqueOptions
  ) {
    setCachedSelectionKey({ currentValue, uniqueOptions });
    setCachedSelected((current) => {
      const nextByValue = new Map(
        current.map((option) => [option.value, option]),
      );

      uniqueOptions.forEach((option) => {
        if (currentValue.includes(option.value)) {
          nextByValue.set(option.value, option);
        }
      });

      return currentValue.flatMap((selectedValue) => {
        const option = nextByValue.get(selectedValue);
        return option ? [option] : [];
      });
    });
  }

  const handleValueChange = (next: string[]) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onValueChange?.(next);
  };

  const handleToggle = (optionValue: string, checked: boolean) => {
    if (checked) {
      handleValueChange([...currentValue, optionValue]);
      return;
    }

    handleValueChange(currentValue.filter((item) => item !== optionValue));
  };

  const handleClear = () => {
    handleValueChange([]);
  };

  const handleOpenChange = (open: boolean) => {
    if (open || !showSearch) return;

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

  return (
    <div className={cn("flex min-w-0 max-w-full", className)}>
      <DropdownMenu onOpenChange={handleOpenChange}>
        <div
          className={cn(
            shellClassName[size],
            "relative w-full",
            isHighlighted &&
              "border-brand-primary bg-brand-primary/10 text-brand-primary",
          )}
        >
          <DropdownMenuTrigger
            id={id}
            disabled={disabled}
            className={cn(
              "flex h-full w-full min-w-0 cursor-pointer items-center gap-2 bg-transparent outline-none",
              size === "sm" ? "px-3" : "px-4",
              "disabled:cursor-not-allowed",
            )}
          >
            {Icon ? (
              <Icon
                className={cn(
                  "shrink-0",
                  size === "sm" ? "size-4" : "size-[18px]",
                  isHighlighted
                    ? "text-brand-primary"
                    : "text-muted-foreground",
                )}
                aria-hidden
              />
            ) : null}

            <span
              className={cn(
                "min-w-0 flex-1 text-left",
                selectedCount > 0 ? "text-foreground" : "text-muted-foreground",
              )}
            >
              <SelectTriggerLabel placeholder={placeholder}>
                {triggerLabel}
              </SelectTriggerLabel>
            </span>

            <CountBadge count={selectedCount} size={size} />

            <span
              className={cn(
                "ml-auto inline-flex shrink-0 items-center justify-center",
                size === "sm" ? "size-6" : "size-7",
                showClear && "invisible",
              )}
              aria-hidden={showClear}
            >
              <ChevronDown
                className={cn(
                  "size-4 shrink-0",
                  isHighlighted
                    ? "text-brand-primary"
                    : "text-muted-foreground",
                )}
                aria-hidden
              />
            </span>
          </DropdownMenuTrigger>

          {showClear ? (
            <CloseIcon
              onClick={handleClear}
              className={cn(
                "top-1/2 z-10 -translate-y-1/2",
                size === "sm" ? "right-3 size-6" : "right-4 size-7",
              )}
              aria-label="Clear selection"
            />
          ) : null}
        </div>

        <DropdownMenuContent
          align="start"
          className="min-w-[12rem] rounded-[10px] p-0"
          positionerClassName={getOverlayLayerClassName(overlayLayer)}
        >
          {showSearch ? (
            <div
              className="border-b border-border p-2"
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
          ) : null}

          <div className="max-h-60 overflow-y-auto p-1" onScroll={handleListScroll}>
            {isLoading && uniqueOptions.length === 0 ? (
              <div className="flex items-center justify-center py-4">
                <Loader2
                  className="size-4 animate-spin text-muted-foreground"
                  aria-label="Loading"
                />
              </div>
            ) : null}

            {!isLoading && visibleOptions.length === 0 ? (
              <p className="px-2 py-3 text-center text-xs text-muted-foreground">
                {uniqueOptions.length === 0 ? "No Options" : "No results"}
              </p>
            ) : null}

            {visibleOptions.map((option) => (
              <DropdownMenuCheckboxItem
                key={option.value}
                checked={currentValue.includes(option.value)}
                disabled={option.disabled}
                onCheckedChange={(checked) => {
                  handleToggle(option.value, checked === true);
                }}
                className="cursor-pointer rounded-md py-2 data-disabled:cursor-not-allowed"
              >
                {renderOption ? renderOption(option) : option.label}
              </DropdownMenuCheckboxItem>
            ))}

            {isFetchingNextPage ? (
              <div className="flex items-center justify-center py-2">
                <Loader2
                  className="size-4 animate-spin text-muted-foreground"
                  aria-label="Loading more"
                />
              </div>
            ) : null}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      {name
        ? currentValue.map((item) => (
            <input key={item} type="hidden" name={name} value={item} />
          ))
        : null}
    </div>
  );
}

export { CustomMultiSelect };
export type { SelectOption };
