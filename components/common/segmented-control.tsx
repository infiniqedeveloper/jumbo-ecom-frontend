"use client";

import { cn } from "@/lib/utils";

export interface SegmentedControlOption<T extends string = string> {
  label: string;
  value: T;
}

interface IProps<T extends string> {
  options: SegmentedControlOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
}

const optionClassName = [
  "min-w-0 flex-1 cursor-pointer rounded-md text-center font-medium leading-tight transition-colors",
  "px-2 py-1 text-[11px]",
  "sm:px-3 sm:py-1.5 sm:text-xs",
].join(" ");

export default function SegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  ariaLabel,
  className,
}: IProps<T>) {
  return (
    <div
      className={cn(
        "flex w-full min-w-0 rounded-lg border border-border bg-background p-0.5",
        className,
      )}
      role="group"
      aria-label={ariaLabel}
    >
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            className={cn(
              optionClassName,
              isActive
                ? "bg-brand-primary text-white"
                : "text-muted-foreground hover:text-foreground",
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
