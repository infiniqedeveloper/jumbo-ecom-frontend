"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

export interface CheckboxGroupOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface IProps {
  options: CheckboxGroupOption[];
  value?: string[];
  onValueChange?: (value: string[]) => void;
  className?: string;
}

export default function CheckboxGroup({
  options,
  value = [],
  onValueChange,
  className,
}: IProps) {
  const toggleOption = (optionValue: string, checked: boolean) => {
    const nextValue = checked
      ? [...value, optionValue]
      : value.filter((item) => item !== optionValue);

    onValueChange?.(nextValue);
  };

  return (
    <div className={cn("flex w-full flex-col gap-3", className)}>
      {options.map((option) => {
        const checked = value.includes(option.value);

        return (
          <label
            key={option.value}
            className={cn(
              "flex items-center gap-3 text-sm text-foreground",
              option.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
            )}
          >
            <Checkbox
              checked={checked}
              disabled={option.disabled}
              onCheckedChange={(next) => toggleOption(option.value, Boolean(next))}
              className="size-5 rounded-md border-border bg-background data-checked:border-brand-primary data-checked:bg-brand-primary data-checked:text-white"
            />
            <span className="min-w-0">{option.label}</span>
          </label>
        );
      })}
    </div>
  );
}
