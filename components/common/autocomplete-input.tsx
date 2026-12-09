"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type UIEvent,
} from "react";
import { createPortal } from "react-dom";
import { Loader2 } from "lucide-react";

import {
  getOverlayLayerClassName,
  type OverlayLayer,
} from "@/components/common/overlay-layer";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const SEARCH_DEBOUNCE_MS = 300;
const LOAD_MORE_OFFSET_PX = 48;
const MENU_GAP_PX = 4;
const MENU_MAX_HEIGHT_PX = 192;

interface MenuPosition {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
}

export interface AutocompleteOption {
  label: string;
  value: string;
}

interface IProps {
  value?: string;
  onValueChange?: (value: string) => void;
  onOptionSelect?: (option: AutocompleteOption) => void;
  onEnter?: (value: string) => void;
  onBlur?: () => void;
  onSearchChange?: (search: string) => void;
  options?: AutocompleteOption[];
  placeholder?: string;
  size?: "default" | "sm";
  disabled?: boolean;
  "aria-invalid"?: boolean;
  isLoading?: boolean;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
  name?: string;
  id?: string;
  "aria-label"?: string;
  className?: string;
  overlayLayer?: OverlayLayer;
}

export default function AutocompleteInput({
  value = "",
  onValueChange,
  onOptionSelect,
  onEnter,
  onBlur,
  onSearchChange,
  options = [],
  placeholder,
  size = "sm",
  disabled = false,
  "aria-invalid": ariaInvalid,
  isLoading = false,
  hasNextPage = false,
  isFetchingNextPage = false,
  onLoadMore,
  name,
  id,
  "aria-label": ariaLabel,
  className,
  overlayLayer = "content",
}: IProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [activeIndexScope, setActiveIndexScope] = useState({
    value,
    optionCount: -1,
  });
  const filteredOptions = useMemo(() => {
    const query = value.trim().toLowerCase();

    if (!query) return options;

    return options.filter((option) =>
      option.label.toLowerCase().includes(query),
    );
  }, [options, value]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      onSearchChange?.(value);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [onSearchChange, value]);

  if (
    activeIndexScope.value !== value ||
    activeIndexScope.optionCount !== filteredOptions.length
  ) {
    setActiveIndexScope({
      value,
      optionCount: filteredOptions.length,
    });
    setActiveIndex(-1);
  }

  const canLoadMore = Boolean(hasNextPage && !isFetchingNextPage && onLoadMore);
  const showSuggestions =
    isOpen && (filteredOptions.length > 0 || isLoading || isFetchingNextPage);
  const resolvedMenuPosition = showSuggestions ? menuPosition : null;

  useLayoutEffect(() => {
    if (!showSuggestions) return;

    const updatePosition = () => {
      const anchor = rootRef.current;

      if (!anchor) return;

      const rect = anchor.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom - MENU_GAP_PX;
      const spaceAbove = rect.top - MENU_GAP_PX;
      const placement =
        spaceBelow < MENU_MAX_HEIGHT_PX && spaceAbove > spaceBelow
          ? "top"
          : "bottom";
      const maxHeight = Math.max(
        120,
        Math.min(
          MENU_MAX_HEIGHT_PX,
          placement === "bottom" ? spaceBelow : spaceAbove,
        ),
      );

      setMenuPosition({
        top:
          placement === "bottom"
            ? rect.bottom + MENU_GAP_PX
            : rect.top - MENU_GAP_PX - maxHeight,
        left: rect.left,
        width: rect.width,
        maxHeight,
      });
    };

    const frameId = window.requestAnimationFrame(updatePosition);
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [showSuggestions, filteredOptions.length, isLoading, isFetchingNextPage]);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (
        rootRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }

      setIsOpen(false);
      setActiveIndex(-1);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  const selectOption = (option: AutocompleteOption) => {
    if (onOptionSelect) {
      onOptionSelect(option);
    } else {
      onValueChange?.(option.label);
    }
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleListScroll = (event: UIEvent<HTMLUListElement>) => {
    if (!canLoadMore) return;

    const target = event.currentTarget;
    const distanceFromBottom =
      target.scrollHeight - target.scrollTop - target.clientHeight;

    if (distanceFromBottom <= LOAD_MORE_OFFSET_PX) {
      onLoadMore?.();
    }
  };

  return (
    <div ref={rootRef} className="relative w-full min-w-0">
      <Input
        id={id}
        name={name}
        value={value}
        size={size}
        aria-label={ariaLabel}
        disabled={disabled}
        placeholder={placeholder}
        role="combobox"
        aria-expanded={showSuggestions}
        aria-invalid={ariaInvalid}
        aria-controls={listId}
        aria-autocomplete="list"
        autoComplete="off"
        className={cn("w-full min-w-0", className)}
        onChange={(event) => {
          onValueChange?.(event.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onBlur={() => {
          onBlur?.();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setIsOpen(false);
            setActiveIndex(-1);
            return;
          }

          if (!showSuggestions || filteredOptions.length === 0) return;

          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((current) =>
              current + 1 >= filteredOptions.length ? 0 : current + 1,
            );
            return;
          }

          if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((current) =>
              current <= 0 ? filteredOptions.length - 1 : current - 1,
            );
            return;
          }

          if (event.key === "Enter") {
            if (activeIndex >= 0 && filteredOptions.length > 0) {
              event.preventDefault();
              selectOption(filteredOptions[activeIndex]);
              return;
            }

            if (onEnter) {
              event.preventDefault();
              onEnter(value);
            }
          }
        }}
      />

      {typeof document !== "undefined" &&
      showSuggestions &&
      resolvedMenuPosition
        ? createPortal(
            <div
              ref={menuRef}
              className={cn(
                getOverlayLayerClassName(overlayLayer),
                "overflow-hidden rounded-[10px] border border-border bg-background text-foreground shadow-md",
              )}
              style={{
                position: "fixed",
                top: resolvedMenuPosition.top,
                left: resolvedMenuPosition.left,
                width: resolvedMenuPosition.width,
                maxHeight: resolvedMenuPosition.maxHeight,
              }}
            >
              <ul
                id={listId}
                role="listbox"
                className="overflow-y-auto py-1"
                style={{ maxHeight: resolvedMenuPosition.maxHeight }}
                onScroll={handleListScroll}
              >
                {isLoading && filteredOptions.length === 0 ? (
                  <li className="px-3 py-2 text-sm text-muted-foreground">
                    Loading...
                  </li>
                ) : (
                  filteredOptions.map((option, index) => (
                    <li
                      key={`${option.value}-${option.label}`}
                      role="presentation"
                    >
                      <button
                        type="button"
                        role="option"
                        aria-selected={index === activeIndex}
                        className={cn(
                          "flex w-full cursor-pointer px-3 py-1.5 text-left text-sm text-foreground hover:bg-muted",
                          index === activeIndex && "bg-muted",
                        )}
                        onMouseDown={(event) => event.preventDefault()}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => selectOption(option)}
                      >
                        <span className="truncate">{option.label}</span>
                      </button>
                    </li>
                  ))
                )}

                {isFetchingNextPage ? (
                  <li className="flex items-center justify-center py-2">
                    <Loader2
                      className="size-4 animate-spin text-muted-foreground"
                      aria-label="Loading more"
                    />
                  </li>
                ) : null}
              </ul>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
