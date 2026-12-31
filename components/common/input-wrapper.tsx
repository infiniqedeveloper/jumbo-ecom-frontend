import React, { isValidElement, cloneElement, type ReactElement } from "react";
import { Info } from "lucide-react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface IProps {
  label?: string;
  error?: string;
  helperText?: string;
  helperTone?: "muted" | "success" | "error";
  children: React.ReactNode;
  className?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  layout?: "vertical" | "horizontal";
}

const adornmentClassName =
  "pointer-events-none absolute top-1/2 flex -translate-y-1/2 text-sm text-muted-foreground";

export default function InputWrapper({
  label,
  error,
  helperText,
  helperTone = "muted",
  children,
  className,
  prefix,
  suffix,
  layout = "horizontal",
}: IProps) {
  const isVertical = layout === "vertical";
  const hasAdornment = Boolean(prefix) || Boolean(suffix);
  const fieldChildren =
    hasAdornment && isValidElement(children)
      ? cloneElement(children as ReactElement<{ className?: string }>, {
          className: cn(
            (children as ReactElement<{ className?: string }>).props.className,
            prefix &&
              (typeof prefix === "string" && prefix.length <= 1
                ? "pl-7!"
                : "pl-20!"),
            suffix &&
              (typeof suffix === "string" && suffix.length <= 1
                ? "pr-8!"
                : "pr-28!"),
          ),
        })
      : children;

  const requiredLabelMatch = label?.match(/^(.*?)(?:\s*)?\*$/);
  const labelNode = label ? (
    <Label className="font-sans font-semibold text-foreground capitalize">
      {requiredLabelMatch ? (
        <span className="inline-flex">
          <span>{requiredLabelMatch[1]}</span>
          <span className="text-destructive">*</span>
        </span>
      ) : (
        label
      )}
    </Label>
  ) : null;

  const fieldNode = hasAdornment ? (
    <div
      className={cn(
        "relative min-w-0",
        isVertical ? "w-full sm:w-auto" : "w-full",
      )}
    >
      {fieldChildren}
      {prefix ? (
        <span className={cn(adornmentClassName, "left-3")}>{prefix}</span>
      ) : null}
      {suffix ? (
        <span className={cn(adornmentClassName, "right-3")}>{suffix}</span>
      ) : null}
    </div>
  ) : (
    <div className={cn("min-w-0", isVertical ? "w-full sm:w-auto" : "flex-1")}>
      {children}
    </div>
  );

  const errorNode = error ? (
    <p className="text-xs font-medium text-destructive">{error}</p>
  ) : null;
  const helperNode =
    helperText && !error ? (
      <div
        className={cn(
          "flex items-start gap-1.5 text-xs leading-4",
          helperTone === "success"
            ? "text-emerald-700"
            : helperTone === "error"
              ? "text-destructive"
              : "text-muted-foreground",
        )}
      >
        <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
        <p>{helperText}</p>
      </div>
    ) : null;

  if (isVertical) {
    return (
      <div
        className={cn(
          "flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-3",
          className,
        )}
      >
        {labelNode ? (
          <div className="sm:flex sm:h-8 sm:shrink-0 sm:items-center">
            {labelNode}
          </div>
        ) : null}

        <div className="flex min-w-0 flex-col items-stretch gap-1.5 sm:items-start">
          {fieldNode}
          {errorNode}
          {helperNode}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      {labelNode}
      {fieldNode}
      {errorNode}
      {helperNode}
    </div>
  );
}
