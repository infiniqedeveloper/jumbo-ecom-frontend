import * as React from "react";

import { cn } from "@/lib/utils";

interface IProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  size?: "default" | "sm" | "xs";
}

const SIZE_STYLES = {
  default: cn(
    "min-h-[44px] px-3.5 py-2.5 text-base",
    "sm:min-h-0 sm:px-4 sm:py-[10px] sm:text-[13.5px]",
    "md:text-sm",
    "lg:px-[18px]",
  ),
  sm: cn(
    "h-8 min-h-8 px-2.5 py-0 text-sm",
    "sm:min-h-8 sm:px-3 sm:py-0 sm:text-sm",
    "lg:px-3",
  ),
  xs: cn(
    "h-7 min-h-7 px-2 py-0 text-xs",
    "sm:min-h-7 sm:px-2 sm:text-xs",
  ),
} as const;

const NUMBER_ALLOWED_KEYS = new Set([
  "Backspace",
  "Delete",
  "Tab",
  "Escape",
  "Enter",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Home",
  "End",
]);

/** Digits and at most one decimal point (positive numbers). */
function sanitizeNumericValue(value: string) {
  const cleaned = value.replace(/[^\d.]/g, "");
  const dotIndex = cleaned.indexOf(".");
  if (dotIndex === -1) return cleaned;

  return (
    cleaned.slice(0, dotIndex + 1) +
    cleaned.slice(dotIndex + 1).replace(/\./g, "")
  );
}

const Input = React.forwardRef<HTMLInputElement, IProps>(
  (
    { className, type, size = "default", onChange, onKeyDown, onWheel, ...props },
    ref,
  ) => {
    const isNumberType = type === "number";

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (type === "tel") {
        e.target.value = e.target.value.replace(/\D/g, "");
      }
      if (isNumberType) {
        e.target.value = sanitizeNumericValue(e.target.value);
      }
      onChange?.(e);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (isNumberType) {
        if (e.ctrlKey || e.metaKey || e.altKey) {
          onKeyDown?.(e);
          return;
        }

        if (NUMBER_ALLOWED_KEYS.has(e.key)) {
          onKeyDown?.(e);
          return;
        }

        if (/^\d$/.test(e.key)) {
          onKeyDown?.(e);
          return;
        }

        if (e.key === "." && !e.currentTarget.value.includes(".")) {
          onKeyDown?.(e);
          return;
        }

        e.preventDefault();
      }

      onKeyDown?.(e);
    };

    const handleWheel = (e: React.WheelEvent<HTMLInputElement>) => {
      if (isNumberType && document.activeElement === e.currentTarget) {
        e.currentTarget.blur();
      }
      onWheel?.(e);
    };

    const isDateType = type === "date" || type === "datetime-local";

    return (
      <input
        type={type}
        data-slot="input"
        className={cn(
          "relative flex w-full rounded-[10px] border border-border bg-background text-foreground shadow-sm outline-none transition-all placeholder:text-muted-foreground",
          SIZE_STYLES[size],
          isDateType &&
            size === "default" && [
              "pr-10 sm:pr-11",
              "[&::-webkit-calendar-picker-indicator]:absolute",
              "[&::-webkit-calendar-picker-indicator]:right-3",
              "[&::-webkit-calendar-picker-indicator]:top-1/2",
              "[&::-webkit-calendar-picker-indicator]:-translate-y-1/2",
              "[&::-webkit-calendar-picker-indicator]:cursor-pointer",
              "sm:[&::-webkit-calendar-picker-indicator]:right-3.5",
              "md:[&::-webkit-calendar-picker-indicator]:right-4",
            ],
          isDateType &&
            size === "sm" && [
              "pr-8",
              "[&::-webkit-calendar-picker-indicator]:absolute",
              "[&::-webkit-calendar-picker-indicator]:right-2.5",
              "[&::-webkit-calendar-picker-indicator]:top-1/2",
              "[&::-webkit-calendar-picker-indicator]:-translate-y-1/2",
              "[&::-webkit-calendar-picker-indicator]:cursor-pointer",
            ],
          "focus:border-brand-primary focus:outline-none focus:ring-0",
          "disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground disabled:placeholder:text-muted-foreground disabled:opacity-100",
          className,
        )}
        ref={ref}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onWheel={handleWheel}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";

export { Input };
