"use client";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { FilterX } from "lucide-react";

import { cn } from "@/lib/utils";

interface IProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
  className?: string;
}

export default function NoData({
  title = "No data found",
  description = "There are no records to display.",
  icon: Icon = FilterX,
  action,
  className,
}: IProps) {
  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col items-center justify-center gap-2.5 overflow-hidden px-3 py-10 text-center sm:gap-3 sm:px-6 sm:py-16 md:px-8",
        className,
      )}
    >
      <div className="relative mb-0.5 size-12 shrink-0 sm:mb-1 sm:size-14">
        <div className="absolute top-0 left-1 size-12 rounded-2xl bg-muted sm:size-14" />
        <div className="relative flex size-12 items-center justify-center rounded-2xl border border-border bg-card shadow-sm sm:size-14">
          <Icon
            className="size-5 text-muted-foreground sm:size-6"
            aria-hidden
          />
        </div>
      </div>

      <div className="flex w-full min-w-0 max-w-md flex-col items-center gap-1">
        <h3 className="w-full text-sm font-semibold break-words text-foreground sm:text-base">
          {title}
        </h3>
        {description ? (
          <p className="w-full text-xs break-words text-muted-foreground sm:text-sm">
            {description}
          </p>
        ) : null}
      </div>

      {action ? (
        <div className="mt-0.5 flex shrink-0 items-center justify-center sm:mt-1">
          {action}
        </div>
      ) : null}
    </div>
  );
}
