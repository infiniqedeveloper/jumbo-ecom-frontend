"use client";

import { cn } from "@/lib/utils";

export interface ChevronStep<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  disabled?: boolean;
  completed?: boolean;
}

interface IProps<T extends string> {
  steps: ChevronStep<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
  readOnly?: boolean;
}

const ARROW_SIZE = 16;

export default function ChevronStepper<T extends string>({
  steps,
  value,
  onChange,
  ariaLabel,
  className,
  readOnly = false,
}: IProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "flex min-w-0 items-stretch overflow-x-auto border-b border-border",
        className,
      )}
    >
          {steps.map((step, index) => {
            const selected = step.value === value;
            const isFirst = index === 0;
            const isLast = index === steps.length - 1;

            return (
              <div
                key={step.value}
                className="relative flex min-w-36 flex-1"
                style={{
                  marginLeft: isFirst ? 0 : -10,
                  zIndex: steps.length - index,
                }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-disabled={step.disabled || readOnly || undefined}
                  disabled={step.disabled}
                  tabIndex={readOnly ? -1 : undefined}
                  style={{
                    clipPath:
                      isFirst && isLast
                        ? undefined
                        : isLast
                          ? `polygon(0 0, 100% 0, 100% 100%, 0 100%, ${ARROW_SIZE}px 50%)`
                          : isFirst
                            ? `polygon(0 0, calc(100% - ${ARROW_SIZE}px) 0, 100% 50%, calc(100% - ${ARROW_SIZE}px) 100%, 0 100%)`
                            : `polygon(0 0, calc(100% - ${ARROW_SIZE}px) 0, 100% 50%, calc(100% - ${ARROW_SIZE}px) 100%, 0 100%, ${ARROW_SIZE}px 50%)`,
                  }}
                  className={cn(
                    "flex h-9 w-full flex-col items-start justify-center text-left sm:h-10",
                    isFirst ? "pr-7 pl-4" : "pr-6 pl-8",
                    isLast && "pr-4",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40",
                    step.disabled
                      ? "cursor-not-allowed bg-muted text-muted-foreground"
                      : readOnly
                        ? "cursor-default"
                        : "cursor-pointer",
                    selected && "bg-brand-primary text-white",
                    !selected &&
                      step.completed &&
                      "bg-brand-primary/12 text-foreground",
                    !readOnly &&
                      !selected &&
                      step.completed &&
                      "hover:bg-brand-primary/20",
                    !selected &&
                      !step.completed &&
                      !step.disabled &&
                      "bg-muted text-foreground",
                    !readOnly &&
                      !selected &&
                      !step.completed &&
                      !step.disabled &&
                      "hover:bg-muted/80",
                  )}
                  onClick={() => {
                    if (readOnly || step.disabled) return;
                    onChange(step.value);
                  }}
                >
                  <span className="w-full truncate text-xs font-semibold sm:text-sm">
                    {step.label}
                  </span>
                  {step.description ? (
                    <span
                      className={cn(
                        "w-full truncate text-[10px] font-medium leading-tight sm:text-[11px]",
                        selected ? "text-white/80" : "text-muted-foreground",
                      )}
                    >
                      {step.description}
                    </span>
                  ) : null}
                </button>
              </div>
            );
          })}
    </div>
  );
}
