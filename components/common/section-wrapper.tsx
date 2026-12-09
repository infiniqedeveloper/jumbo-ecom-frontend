"use client";

import { useState, type ReactNode } from "react";

import { ChevronDown, ChevronUp, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface IProps {
  title: ReactNode;
  icon?: LucideIcon;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
  isExpandable?: boolean;
  defaultExpanded?: boolean;
  isExpanded?: boolean;
  onExpandedChange?: (isExpanded: boolean) => void;
  action?: ReactNode;
}

export default function SectionWrapper({
  title,
  icon: Icon,
  children,
  className,
  headerClassName,
  isExpandable = false,
  defaultExpanded = true,
  isExpanded: isExpandedProp,
  onExpandedChange,
  action,
}: IProps) {
  const [uncontrolledExpanded, setUncontrolledExpanded] =
    useState(defaultExpanded);
  const isControlled = isExpandedProp !== undefined;
  const isExpanded = isExpandable
    ? (isExpandedProp ?? uncontrolledExpanded)
    : true;

  const toggleExpanded = () => {
    const next = !isExpanded;

    if (isControlled) {
      onExpandedChange?.(next);
      return;
    }

    setUncontrolledExpanded(next);
  };

  return (
    <section
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-2 border-b border-border bg-muted/60 px-3 py-2",
          action && "gap-y-2",
          headerClassName,
        )}
      >
        {isExpandable ? (
          <button
            type="button"
            className={cn(
              "flex min-w-0 cursor-pointer items-center gap-2 text-left",
              action
                ? "w-full sm:w-auto sm:min-w-0 sm:flex-1"
                : "min-w-0 flex-1",
            )}
            onClick={toggleExpanded}
            aria-expanded={isExpanded}
          >
            <span className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-foreground sm:gap-2 sm:text-sm">
              {Icon ? (
                <Icon
                  className="size-3.5 shrink-0 text-muted-foreground sm:size-4"
                  aria-hidden
                />
              ) : null}

              {title}
            </span>
          </button>
        ) : (
          <div
            className={cn(
              "flex min-w-0 items-center gap-2 text-left",
              action
                ? "w-full sm:w-auto sm:min-w-0 sm:flex-1"
                : "min-w-0 flex-1",
            )}
          >
            <span className="flex min-w-0 items-center gap-1.5 text-xs font-semibold text-foreground sm:gap-2 sm:text-sm">
              {Icon ? (
                <Icon
                  className="size-3.5 shrink-0 text-muted-foreground sm:size-4"
                  aria-hidden
                />
              ) : null}

              {title}
            </span>
          </div>
        )}

        {action || isExpandable ? (
          <div
            className={cn(
              "flex shrink-0 items-center gap-2",
              action && "w-full justify-end sm:w-auto",
            )}
          >
            {action}

            {isExpandable ? (
              <button
                type="button"
                className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-border bg-background sm:size-8"
                onClick={toggleExpanded}
                aria-label={isExpanded ? "Collapse section" : "Expand section"}
                aria-expanded={isExpanded}
              >
                {isExpanded ? (
                  <ChevronUp
                    className="size-3.5 text-muted-foreground sm:size-4"
                    aria-hidden
                  />
                ) : (
                  <ChevronDown
                    className="size-3.5 text-muted-foreground sm:size-4"
                    aria-hidden
                  />
                )}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      {isExpanded ? children : null}
    </section>
  );
}
