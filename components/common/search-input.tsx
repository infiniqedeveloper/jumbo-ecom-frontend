"use client";

import * as React from "react";
import { Search } from "lucide-react";

import CloseIcon from "@/components/common/close-icon";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface IProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof Input>,
    "value" | "defaultValue" | "type"
  > {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
  isShortcutVisible?: boolean;
}

const SIZE_STYLES = {
  default: {
    iconWrap:
      "left-3 sm:left-3.5 md:left-4 lg:left-[18px]",
    icon: "h-4 w-4 sm:h-[17px] sm:w-[17px]",
    input: "pl-10 sm:pl-11 md:pl-12 lg:pl-[3.25rem]",
    inputWithClear: "pr-10 sm:pr-11 md:pr-12",
    inputWithShortcut: "pr-14",
    inputPlain: "pr-3.5 sm:pr-4 lg:pr-[18px]",
  },
  sm: {
    iconWrap: "left-2.5",
    icon: "h-3.5 w-3.5",
    input:
      "pl-8 sm:pl-8 lg:pl-8",
    inputWithClear: "pr-8",
    inputWithShortcut: "pr-12",
    inputPlain: "pr-2.5",
  },
  xs: {
    iconWrap: "left-2",
    icon: "h-3 w-3",
    input: "pl-7",
    inputWithClear: "pr-7",
    inputWithShortcut: "pr-11",
    inputPlain: "pr-2",
  },
} as const;

const SearchInput = React.forwardRef<HTMLInputElement, IProps>(
  (
    {
      className,
      value,
      defaultValue = "",
      onChange,
      onValueChange,
      onClear,
      disabled,
      size = "default",
      isShortcutVisible = false,
      ...props
    },
    ref,
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);

    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const [internalValue, setInternalValue] = React.useState(defaultValue);

    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const showClear = currentValue.length > 0 && !disabled;
    const showShortcut = isShortcutVisible && !showClear && !disabled;
    const styles = SIZE_STYLES[size];

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalValue(event.target.value);
      }

      onValueChange?.(event.target.value);
      onChange?.(event);
    };

    const handleClear = () => {
      if (!isControlled) {
        setInternalValue("");
      }

      onValueChange?.("");
      onClear?.();

      inputRef.current?.focus();
    };

    return (
      <div className="relative w-full">
        <div
          className={cn(
            "pointer-events-none absolute top-1/2 z-10 flex -translate-y-1/2 items-center",
            styles.iconWrap,
          )}
        >
          <Search
            className={cn("shrink-0 text-muted-foreground", styles.icon)}
            aria-hidden
          />
        </div>

        <Input
          ref={inputRef}
          type="text"
          size={size}
          value={currentValue}
          onChange={handleChange}
          disabled={disabled}
          className={cn(
            styles.input,
            showClear
              ? styles.inputWithClear
              : showShortcut
                ? styles.inputWithShortcut
                : styles.inputPlain,
            className,
          )}
          {...props}
        />

        {showClear ? (
          <CloseIcon
            onClick={handleClear}
            className={cn(
              "top-1/2 right-2 z-10 -translate-y-1/2",
              size === "sm" && "size-6",
              size === "xs" && "size-5",
            )}
            aria-label="Clear search"
          />
        ) : null}

        {showShortcut ? (
          <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 items-center rounded-md border border-border bg-muted px-1.5 py-0.5 font-sans text-[11px] font-medium text-muted-foreground sm:inline-flex">
            ⌘ K
          </kbd>
        ) : null}
      </div>
    );
  },
);

SearchInput.displayName = "SearchInput";

export default SearchInput;
export { SearchInput };
