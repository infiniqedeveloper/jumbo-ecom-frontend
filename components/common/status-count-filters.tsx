"use client";

import { cn } from "@/lib/utils";

export interface StatusCountFilterOption<T extends string = string> {
  value: T;
  label: string;
  count?: number;
}

interface IProps<T extends string> {
  options: StatusCountFilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export default function StatusCountFilters<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: IProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "flex w-full min-w-0 rounded-lg bg-muted p-1 sm:inline-flex sm:w-auto",
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            className={cn(
              "inline-flex h-6 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1 rounded-md px-2 text-[11px] leading-none font-medium transition-colors sm:flex-none sm:px-2.5",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40",
              selected
                ? "bg-brand-primary text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
            onClick={() => onChange(option.value)}
          >
            <span className="truncate">{option.label}</span>
            {typeof option.count === "number" ? (
              <span
                className={cn(
                  "shrink-0 rounded-md px-1.5 text-[10px] leading-4 font-semibold",
                  selected
                    ? "bg-white/20 text-white"
                    : "bg-background text-foreground",
                )}
              >
                {option.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
