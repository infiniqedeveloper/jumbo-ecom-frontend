"use client";

import type { LucideIcon } from "lucide-react";

import CountBadge from "@/components/common/count-badge";
import { cn } from "@/lib/utils";

export interface TabOption {
  label: string;
  value: string;
  count?: number;
  disabled?: boolean;
  icon?: LucideIcon;
}

interface IProps {
  tabs: TabOption[];
  value: string;
  onValueChange: (value: string) => void;
  size?: "default" | "sm";
  className?: string;
}

export default function CustomTabs({
  tabs,
  value,
  onValueChange,
  size = "default",
  className,
}: IProps) {
  return (
    <div
      className={cn(
        "min-w-0 max-w-full overflow-x-auto",
        "[scrollbar-width:thin] [&::-webkit-scrollbar]:block [&::-webkit-scrollbar]:h-1.5",
        "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border",
        className,
      )}
    >
      <div
        role="tablist"
        className={cn(
          "inline-flex w-max items-center rounded-lg bg-muted",
          size === "sm" ? "h-7 p-0.5 sm:h-8 md:h-9" : "h-8 p-0.5 sm:h-10 sm:p-1",
        )}
      >
        {tabs.map((tab) => {
          const isActive = tab.value === value;
          const showCount = tab.count !== undefined;
          const Icon = tab.icon;

          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={tab.disabled}
              className={cn(
                "inline-flex h-full shrink-0 cursor-pointer items-center justify-center rounded-lg font-medium whitespace-nowrap text-foreground transition-all duration-200",
                "disabled:cursor-not-allowed disabled:opacity-50",
                size === "sm"
                  ? "gap-1 px-2 text-[11px] sm:gap-1.5 sm:px-3 sm:text-xs md:px-4 md:text-sm"
                  : "gap-1.5 px-3 text-xs sm:gap-2 sm:px-5 sm:text-sm",
                isActive
                  ? "border-2 border-border bg-background shadow-[0_2px_8px_rgba(15,23,42,0.10)]"
                  : "border-2 border-transparent bg-transparent hover:bg-background/60",
              )}
              onClick={() => {
                if (tab.disabled || isActive) return;
                onValueChange(tab.value);
              }}
            >
              {Icon ? (
                <Icon
                  className={cn(
                    "shrink-0",
                    size === "sm"
                      ? "size-3 sm:size-3.5 md:size-4"
                      : "size-3.5 sm:size-4",
                  )}
                  aria-hidden
                />
              ) : null}

              <span>{tab.label}</span>

              {showCount ? (
                <CountBadge
                  count={tab.count ?? 0}
                  size={size}
                  className={
                    size === "sm"
                      ? "size-4 text-[8px] sm:size-5 sm:text-[10px]"
                      : "size-5 text-[10px] sm:size-6 sm:text-[11px]"
                  }
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}