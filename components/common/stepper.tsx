"use client";

import { ChevronsRight, CircleCheckBig } from "lucide-react";

import { cn } from "@/lib/utils";

export interface StepperStep {
  label: string;
}

interface IProps {
  steps: StepperStep[];
  currentStep: number;
  onStepChange?: (step: number) => void;
  canSelectAnyStep?: boolean;
  className?: string;
}

export default function Stepper({
  steps,
  currentStep,
  onStepChange,
  canSelectAnyStep = false,
  className,
}: IProps) {
  return (
    <nav
      aria-label="Progress"
      className={cn(
        "w-full min-w-0 overflow-x-auto",
        "scrollbar-none",
        className,
      )}
    >
      <ol
        className={cn(
          "flex min-w-max items-center justify-center",
          "gap-1.5 px-0.5 sm:gap-2 sm:px-1 md:gap-2.5",
        )}
      >
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;
          const isClickable =
            Boolean(onStepChange) &&
            stepNumber !== currentStep &&
            (canSelectAnyStep || isCompleted);

          const content = (
            <>
              {isCompleted ? (
                <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-white sm:size-5 md:size-6">
                  <CircleCheckBig
                    className="size-2.5 text-brand-primary sm:size-3 md:size-3.5"
                    strokeWidth={2.75}
                    aria-hidden
                  />
                </span>
              ) : (
                <span
                  className={cn(
                    "inline-flex size-4 shrink-0 items-center justify-center",
                    "rounded-full text-[10px] font-medium leading-none sm:size-5 sm:text-xs md:size-6 md:text-sm",
                    isActive
                      ? "bg-brand-primary text-white"
                      : "border border-border bg-background text-foreground",
                  )}
                >
                  {stepNumber}
                </span>
              )}

              <span className="whitespace-nowrap text-[11px] font-medium leading-none sm:text-xs md:text-sm">
                {step.label}
              </span>
            </>
          );

          const pillClassName = cn(
            "inline-flex h-7 items-center gap-1 rounded-full border px-1.5",
            "text-[11px] font-medium transition-colors",
            "sm:h-8 sm:gap-1.5 sm:px-2 sm:text-xs md:gap-2 md:text-sm",
            isCompleted && "border-transparent bg-brand-primary text-white",
            isActive &&
              "border-brand-primary/20 bg-brand-primary/10 text-foreground",
            !isCompleted &&
              !isActive &&
              "border-border bg-background text-foreground",
            isClickable && "cursor-pointer",
            isClickable && isCompleted && "hover:bg-brand-primary/90",
            isClickable && !isCompleted && "hover:bg-muted",
          );

          return (
            <li
              key={step.label}
              className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-2.5"
            >
              {index > 0 ? (
                <ChevronsRight
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-muted-foreground sm:size-4 md:size-5"
                  strokeWidth={2.5}
                />
              ) : null}

              {isClickable ? (
                <button
                  type="button"
                  onClick={() => onStepChange?.(stepNumber)}
                  className={pillClassName}
                >
                  {content}
                </button>
              ) : (
                <div
                  aria-current={isActive ? "step" : undefined}
                  className={pillClassName}
                >
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
