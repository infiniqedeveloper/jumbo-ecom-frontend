"use client";

import type { LucideIcon } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface IProps {
  icon: LucideIcon;
  label: string;
  tooltip: string;
  className?: string;
  onClick?: () => void;
}

export default function IconTooltip({
  icon: Icon,
  label,
  tooltip,
  className,
  onClick,
}: IProps) {
  return (
    <TooltipProvider delay={0}>
      <Tooltip>
        <TooltipTrigger
          type="button"
          className={cn(
            "inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full",
            className,
          )}
          aria-label={label}
          data-stop-row-click
          onClick={(event) => {
            event.stopPropagation();
            onClick?.();
          }}
          onPointerDown={(event) => event.stopPropagation()}
        >
          <Icon className="size-3.5" aria-hidden />
        </TooltipTrigger>
        <TooltipContent side="top">{tooltip}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
