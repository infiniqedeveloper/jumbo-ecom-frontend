"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type UIEvent,
} from "react";
import { createPortal } from "react-dom";
import { Loader2, Plus } from "lucide-react";

import {
  getOverlayLayerClassName,
  type OverlayLayer,
} from "@/components/common/overlay-layer";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const SEARCH_DEBOUNCE_MS = 300;
const LOAD_MORE_OFFSET_PX = 48;
const CREATE_OPTION_VALUE = "__create__";
const MENU_GAP_PX = 4;
const MENU_MAX_HEIGHT_PX = 192;

export interface CreatableAutocompleteOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface MenuPosition {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
}

interface IProps {
  value?: string | null;
  onValueChange?: (value: string | null) => void;
  onBlur?: () => void;
  onSearchChange?: (search: string) => void;
  options?: CreatableAutocompleteOption[];
  onCreate?: (query: string) => void | Promise<void>;
  canCreate?: (query: string) => boolean;
  isCreating?: boolean;
  clearInputAfterCreate?: boolean;
  createOptionLabel?: (query: string) => ReactNode;
  placeholder?: string;
  size?: "default" | "sm";
  disabled?: boolean;
  isLoading?: boolean;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
  name?: string;
  id?: string;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  className?: string;
  overlayLayer?: OverlayLayer;
}

export default function CreatableAutocompleteInput({
  value = null,
  onValueChange,
  onBlur,
  onSearchChange,
  options = [],
  onCreate,
  canCreate,
  isCreating = false,
  clearInputAfterCreate = false,
  createOptionLabel,
  placeholder,
  size = "sm",
  disabled = false,
  isLoading = false,
  hasNextPage = false,
  isFetchingNextPage = false,
  onLoadMore,
  name,
  id,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
  className,
  overlayLayer = "content",
}: IProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [draftText, setDraftText] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState<MenuPosition | null>(null);
  const selectedOption = options.find((option) => option.value === value);
  const inputText = draftText ?? selectedOption?.label ?? "";

  const filteredOptions = useMemo(() => {
    const query = inputText.trim().toLowerCase();

    if (!query) return options;

    return options.filter((option) =>
      option.label.toLowerCase().includes(query),
    );
  }, [options, inputText]);

  const query = inputText.trim();
  const hasExactMatch = filteredOptions.some(
    (option) => option.label.trim().toLowerCase() === query.toLowerCase(),
  );
  const showCreateOption = Boolean(
    onCreate && query && !hasExactMatch && (canCreate?.(query) ?? true),
  );
  const listItems = useMemo(() => {
    if (!showCreateOption) return filteredOptions;

    return [
      ...filteredOptions,
      {
        label: query,
        value: CREATE_OPTION_VALUE,
      },
    ];
  }, [filteredOptions, query, showCreateOption]);

  const canLoadMore = Boolean(hasNextPage && !isFetchingNextPage && onLoadMore);
  const showSuggestions =
    isOpen &&
    (listItems.length > 0 || isLoading || isFetchingNextPage || isCreating);
  const resolvedMenuPosition = showSuggestions ? menuPosition : null;

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      onSearchChange?.(inputText);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [onSearchChange, inputText]);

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
  }, [showSuggestions, listItems.length, isLoading, isFetchingNextPage]);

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

  const selectOption = (option: CreatableAutocompleteOption) => {
    if (option.disabled) return;

    onValueChange?.(option.value);
    setDraftText(null);
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const handleCreate = async () => {
    if (!onCreate || !query || isCreating || canCreate?.(query) === false) return;

    setIsOpen(false);
    setActiveIndex(-1);
    await onCreate(query);
    setDraftText(clearInputAfterCreate ? null : query);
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

  const nextEnabledIndex = (currentIndex: number, direction: 1 | -1) => {
    if (listItems.length === 0) return -1;
    const startIndex =
      currentIndex < 0 ? (direction === 1 ? -1 : 0) : currentIndex;

    for (let offset = 1; offset <= listItems.length; offset += 1) {
      const index =
        (startIndex + direction * offset + listItems.length) %
        listItems.length;

      if (!listItems[index].disabled) return index;
    }

    return -1;
  };

  const menu =
    typeof document !== "undefined" &&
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
              {isLoading &&
              filteredOptions.length === 0 &&
              !showCreateOption ? (
                <li className="px-3 py-2 text-sm text-muted-foreground">
                  Loading...
                </li>
              ) : (
                listItems.map((option, index) => {
                  const isCreate = option.value === CREATE_OPTION_VALUE;

                  return (
                    <li
                      key={`${option.value}-${option.label}`}
                      role="presentation"
                    >
                      <button
                        type="button"
                        role="option"
                        aria-selected={index === activeIndex}
                        disabled={isCreate ? isCreating : option.disabled}
                        className={cn(
                          "flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-left text-sm hover:bg-muted",
                          index === activeIndex && "bg-muted",
                          isCreate
                            ? "font-medium text-brand-primary"
                            : option.disabled
                              ? "text-muted-foreground"
                              : "text-foreground",
                          option.disabled &&
                            "cursor-not-allowed opacity-50 hover:bg-transparent",
                        )}
                        onMouseDown={(event) => event.preventDefault()}
                        onMouseEnter={() => {
                          if (!option.disabled) setActiveIndex(index);
                        }}
                        onClick={() => {
                          if (isCreate) {
                            void handleCreate();
                            return;
                          }

                          selectOption(option);
                        }}
                      >
                        {isCreate ? (
                          <>
                            {isCreating ? (
                              <Loader2
                                className="size-3.5 shrink-0 animate-spin"
                                aria-hidden
                              />
                            ) : (
                              <Plus
                                className="size-3.5 shrink-0"
                                aria-hidden
                              />
                            )}
                            <span className="truncate">
                              {createOptionLabel?.(query) ??
                                `Create "${query}"`}
                            </span>
                          </>
                        ) : (
                          <span className="truncate">{option.label}</span>
                        )}
                      </button>
                    </li>
                  );
                })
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
      : null;

  return (
    <div ref={rootRef} className="relative w-full min-w-0">
      <Input
        id={id}
        name={name}
        value={inputText}
        size={size}
        disabled={disabled || isCreating}
        placeholder={placeholder}
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={showSuggestions}
        aria-invalid={ariaInvalid}
        aria-controls={listId}
        aria-autocomplete="list"
        autoComplete="off"
        className={cn("w-full min-w-0", className)}
        onChange={(event) => {
          const next = event.target.value;
          setDraftText(next);
          setActiveIndex(-1);
          if (value) onValueChange?.(null);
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

          if (!showSuggestions || listItems.length === 0) return;

          if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((current) => nextEnabledIndex(current, 1));
            return;
          }

          if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((current) => nextEnabledIndex(current, -1));
            return;
          }

          if (event.key === "Enter" && activeIndex >= 0) {
            event.preventDefault();
            const option = listItems[activeIndex];

            if (option.value === CREATE_OPTION_VALUE) {
              void handleCreate();
              return;
            }

            selectOption(option);
          }
        }}
      />

      {menu}
    </div>
  );
}
