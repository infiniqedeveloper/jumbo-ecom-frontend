"use client";

import type { TabOption } from "@/components/common/custom-tabs";
import CountBadge from "@/components/common/count-badge";
import { cn } from "@/lib/utils";

interface IProps {
  tabs: TabOption[];
  value: string;
  onValueChange: (value: string) => void;
  size?: "default" | "sm";
  className?: string;
}

export default function UnderlinedTabs({
  tabs,
  value,
  onValueChange,
  size = "default",
  className,
}: IProps) {
  return (
    <div
      className={cn(
        "h-full min-w-0 max-w-full self-stretch overflow-x-auto bg-background",
        "[scrollbar-width:thin] [&::-webkit-scrollbar]:block [&::-webkit-scrollbar]:h-1.5",
        "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border",
        className,
      )}
    >
      <div
        role="tablist"
        className={cn(
          "inline-flex h-full w-max items-center",
          size === "sm"
            ? "min-h-7 sm:min-h-8 md:min-h-9"
            : "min-h-8 sm:min-h-10",
        )}
      >
        {tabs.map((tab) => {
          const isActive = tab.value === value;
          const Icon = tab.icon;

          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={tab.disabled}
              className={cn(
                "inline-flex h-full shrink-0 cursor-pointer items-center justify-center border-2 border-transparent font-medium whitespace-nowrap transition-all duration-200",
                "disabled:cursor-not-allowed disabled:opacity-50",
                size === "sm"
                  ? "gap-1 px-2 text-[11px] sm:gap-1.5 sm:px-3 sm:text-xs md:px-4 md:text-sm"
                  : "gap-1.5 px-3 text-xs sm:gap-2 sm:px-5 sm:text-sm",
                isActive
                  ? "border-b-brand-primary bg-brand-primary/5 text-brand-primary"
                  : "text-muted-foreground hover:bg-muted/40 hover:text-foreground",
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

              {tab.count !== undefined ? (
                <CountBadge
                  count={tab.count}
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
