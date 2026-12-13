"use client";

import { cn } from "@/lib/utils";

export interface CountTabOption<T extends string = string> {
  value: T;
  label: string;
  count?: number;
  disabled?: boolean;
}

interface IProps<T extends string> {
  options: CountTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export default function CountTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: IProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "flex w-full min-w-0 items-end gap-8 border-b border-border",
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;
        const showCount = typeof option.count === "number" && option.count > 0;

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-disabled={option.disabled || undefined}
            disabled={option.disabled}
            className={cn(
              "relative inline-flex items-center pb-2.5 text-xs font-medium whitespace-nowrap sm:text-sm",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-primary/40",
              option.disabled
                ? "cursor-not-allowed text-muted-foreground/50"
                : "cursor-pointer",
              !option.disabled &&
                (selected
                  ? "text-brand-primary"
                  : "text-muted-foreground hover:text-foreground"),
            )}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              if (option.disabled) return;
              onChange(option.value);
            }}
          >
            <span>{option.label}</span>
            {showCount ? (
              <span className="tabular-nums"> · {option.count}</span>
            ) : null}
            {selected ? (
              <span className="absolute inset-x-0 -bottom-px h-0.5 bg-brand-primary" />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
