"use client";

import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

interface IProps {
  isCollapsed: boolean;
  onToggle: () => void;
  className?: string;
}

export default function SidebarCollapseButton({
  isCollapsed,
  onToggle,
  className,
}: IProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      className={cn(
        "flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:bg-gradient-to-r hover:from-muted hover:to-card",
        className,
      )}
    >
      <ChevronRight
        className={cn(
          "size-5 shrink-0 transition-transform duration-300",
          !isCollapsed && "rotate-180",
        )}
        strokeWidth={1.3}
      />
    </button>
  );
}
