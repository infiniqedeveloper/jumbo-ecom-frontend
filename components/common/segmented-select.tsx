"use client";

import { cn } from "@/lib/utils";

export interface SegmentedSelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface IProps {
  options: SegmentedSelectOption[];
  value: string | null;
  onValueChange: (value: string) => void;
  ariaLabel: string;
  disabled?: boolean;
  className?: string;
}

export default function SegmentedSelect({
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
        "flex min-h-8 w-full min-w-0 flex-wrap items-center gap-0.5 rounded-lg bg-muted p-0.5 sm:min-h-9 sm:flex-nowrap sm:rounded-xl sm:p-1",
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
              "inline-flex min-h-7 min-w-0 flex-1 basis-[calc(33.333%-0.125rem)] cursor-pointer items-center justify-center rounded-md border-2 border-transparent px-1 py-1 text-center text-[11px] leading-tight font-medium text-foreground transition-colors sm:min-h-0 sm:basis-0 sm:rounded-lg sm:px-2 sm:py-0 sm:text-sm sm:leading-normal",
              "disabled:cursor-not-allowed disabled:opacity-50",
              isSelected
                ? "border-border bg-background shadow-sm"
                : "bg-transparent hover:bg-background/60",
            )}
            onClick={() => onValueChange(option.value)}
          >
            <span className="whitespace-normal text-center">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
