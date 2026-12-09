"use client";

import { Check, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export interface SegmentedStepperStep {
  label: string;
  icon: LucideIcon;
}

interface IProps {
  steps: SegmentedStepperStep[];
  currentStep: number;
  onStepChange?: (step: number) => void;
  canSelectAnyStep?: boolean;
  className?: string;
}

export default function SegmentedStepper({
  steps,
  currentStep,
  onStepChange,
  canSelectAnyStep = false,
  className,
}: IProps) {
  return (
    <nav
      aria-label="Progress"
      className={cn("w-full min-w-0 overflow-x-auto scrollbar-none", className)}
    >
      <ol className="mx-auto flex w-max min-w-max items-center justify-center px-3 sm:px-4">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;
          const isClickable =
            Boolean(onStepChange) &&
            !isActive &&
            (canSelectAnyStep || isCompleted);
          const StepIcon = isCompleted ? Check : step.icon;
          const stepClassName = cn(
            "inline-flex h-8 shrink-0 items-center overflow-hidden rounded-lg border text-sm font-medium shadow-sm transition-colors sm:h-8",
            isCompleted && "border-transparent bg-emerald-600 text-white",
            isActive &&
              !isCompleted &&
              "border-sky-300 bg-sky-50 text-foreground",
            !isActive &&
              !isCompleted &&
              "border-border bg-background text-foreground",
            isClickable && !isCompleted && "cursor-pointer hover:bg-muted",
            isClickable && isActive && "hover:bg-sky-100",
            isClickable && isCompleted && "cursor-pointer hover:bg-emerald-700",
          );
          const iconWrapClassName = cn(
            "flex h-full w-8 shrink-0 items-center justify-center border-r",
            isCompleted && "border-white/30",
            isActive && !isCompleted && "border-sky-200",
            !isActive && !isCompleted && "border-border",
          );
          const stepContent = (
            <>
              <span className={iconWrapClassName}>
                <StepIcon className="size-3.5" aria-hidden="true" />
              </span>
              <span className="px-3">{step.label}</span>
            </>
          );

          return (
            <li
              key={step.label}
              className="flex shrink-0 items-center last:flex-none"
            >
              {isClickable ? (
                <button
                  type="button"
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => onStepChange?.(stepNumber)}
                  className={stepClassName}
                >
                  {stepContent}
                </button>
              ) : (
                <div
                  aria-current={isActive ? "step" : undefined}
                  className={stepClassName}
                >
                  {stepContent}
                </div>
              )}
              {index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="mx-1 h-px w-14 bg-border sm:mx-1.5 sm:w-24"
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
