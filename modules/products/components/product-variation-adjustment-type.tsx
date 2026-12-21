"use client";

import { cn } from "@/lib/utils";
import type { ProductAdjustmentType } from "@/types/products";

interface IProps {
  value: ProductAdjustmentType;
  onValueChange: (value: ProductAdjustmentType) => void;
  disabled?: boolean;
}

const OPTIONS: {
  value: ProductAdjustmentType;
  label: string;
  ariaLabel: string;
}[] = [
  { value: "extra", label: "+", ariaLabel: "Increase rate" },
  { value: "lower", label: "−", ariaLabel: "Decrease rate" },
];

export default function ProductVariationAdjustmentType({
  value,
  onValueChange,
  disabled = false,
}: IProps) {
  return (
    <div
      role="group"
      aria-label="Rate adjustment"
      className="inline-flex h-7 shrink-0 items-center rounded-md border border-border bg-muted p-0.5"
    >
      {OPTIONS.map((option) => {
        const isSelected = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isSelected}
            aria-label={option.ariaLabel}
            disabled={disabled}
            className={cn(
              "inline-flex size-6 items-center justify-center rounded-sm text-xs font-semibold",
              disabled
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer",
              isSelected
                ? "bg-background text-foreground shadow-sm"
                : "bg-transparent text-muted-foreground hover:text-foreground",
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
