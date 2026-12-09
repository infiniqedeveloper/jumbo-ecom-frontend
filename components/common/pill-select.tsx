"use client";

import { cn } from "@/lib/utils";

interface IProps {
  options: {
    label: string;
    value: string;
    disabled?: boolean;
  }[];
  value: string | null;
  onValueChange: (value: string) => void;
  ariaLabel: string;
  disabled?: boolean;
  className?: string;
}

export default function PillSelect({
  options,
  value,
  onValueChange,
  ariaLabel,
  disabled = false,
  className,
}: IProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "flex w-full min-w-0 flex-wrap items-center justify-center gap-1.5",
        className,
      )}
    >
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            disabled={disabled || option.disabled}
            className={cn(
              "inline-flex min-h-6 shrink-0 cursor-pointer items-center justify-center rounded-full border px-2.5 py-0.5 text-xs leading-tight font-medium transition-colors",
              "disabled:cursor-not-allowed disabled:opacity-50",
              isSelected
                ? "border-inquiry-status-open/40 bg-inquiry-status-open/10 text-inquiry-status-open"
                : "border-border bg-background text-foreground hover:bg-muted",
            )}
            onClick={() => onValueChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
