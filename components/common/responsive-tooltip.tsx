"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

interface IProps {
  label: string;
  tooltip: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

const SMALL_SCREEN_QUERY = "(max-width: 639px)";

export default function ResponsiveTooltip({
  label,
  tooltip,
  children,
  className,
  onClick,
}: IProps) {
  const isSmallScreen = useMediaQuery(SMALL_SCREEN_QUERY);
  const [open, setOpen] = useState(false);

  return (
    <TooltipProvider delay={0}>
      <Tooltip
        open={open}
        onOpenChange={(nextOpen, eventDetails) => {
          const reason = eventDetails.reason;

          if (isSmallScreen) {
            if (reason === "trigger-hover" || reason === "trigger-press") {
              return;
            }

            setOpen(nextOpen);
            return;
          }

          if (reason === "trigger-press") return;

          setOpen(nextOpen);
        }}
      >
        <TooltipTrigger
          type="button"
          className={cn(
            "inline-flex shrink-0 cursor-pointer items-center justify-center",
            className,
          )}
          aria-label={label}
          data-stop-row-click
          onClick={(event) => {
            event.stopPropagation();
            if (isSmallScreen) {
              setOpen((current) => !current);
            }
            onClick?.();
          }}
          onPointerDown={(event) => event.stopPropagation()}
        >
          {children}
        </TooltipTrigger>
        <TooltipContent side="top">{tooltip}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
