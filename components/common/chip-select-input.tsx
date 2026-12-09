"use client";

import { X } from "lucide-react";

import { cn } from "@/lib/utils";

export interface ChipSelectOption {
  label: string;
  value: string;
}

interface IProps {
  options: ChipSelectOption[];
  value?: string[];
  onValueChange?: (value: string[]) => void;
  className?: string;
  disabled?: boolean;
}

const chipClassName =
  "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-sm font-medium transition-colors";

export default function ChipSelectInput({
  options,
  value = [],
  onValueChange,
  className,
  disabled = false,
}: IProps) {
  const toggleValue = (optionValue: string) => {
    if (disabled) return;

    const isSelected = value.includes(optionValue);
    const nextValue = isSelected
      ? value.filter((item) => item !== optionValue)
      : [...value, optionValue];

    onValueChange?.(nextValue);
  };

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option) => {
        const isActive = value.includes(option.value);

        return (
          <button
            key={option.value}
            type="button"
            disabled={disabled}
            aria-pressed={isActive}
            className={cn(
              chipClassName,
              isActive
                ? "border-brand-primary/40 bg-brand-primary/10 text-foreground"
                : "border-border bg-background text-foreground hover:bg-muted",
              disabled && "cursor-not-allowed opacity-60",
            )}
            onClick={() => toggleValue(option.value)}
          >
            {option.label}
            {isActive ? (
              <X className="size-3.5 text-muted-foreground" aria-hidden />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
