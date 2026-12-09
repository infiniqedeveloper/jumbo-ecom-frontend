"use client";

import { useEffect, useState } from "react";

import Chip from "@/components/common/chip";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface ChipOverflowItem {
  id: string;
  name: string;
}

interface IProps {
  items: ChipOverflowItem[];
  toneIndexOffset?: number;
  moreNoun?: string;
  className?: string;
}

const SMALL_SCREEN_QUERY = "(max-width: 639px)";

export default function ChipOverflowIndicator({
  items,
  toneIndexOffset = 0,
  moreNoun = "items",
  className,
}: IProps) {
  const [open, setOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(SMALL_SCREEN_QUERY);
    const update = () => setIsSmallScreen(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <TooltipProvider delay={0} closeDelay={120}>
      <Tooltip
        open={open}
        onOpenChange={(nextOpen, eventDetails) => {
          const reason = eventDetails.reason;

          if (isSmallScreen && reason === "trigger-hover") return;
          if (!isSmallScreen && reason === "trigger-press") return;

          setOpen(nextOpen);
        }}
      >
        <TooltipTrigger
          className={cn(
            "inline-flex h-6 cursor-pointer items-center rounded-full border border-border bg-background px-2.5 text-xs font-medium text-muted-foreground",
            className,
          )}
          aria-label={`${items.length} more ${moreNoun}`}
        >
          +{items.length} more
        </TooltipTrigger>
        <TooltipContent
          side="bottom"
          align="start"
          sideOffset={8}
          className="flex w-56 max-w-[calc(100vw-2rem)] flex-wrap gap-2 rounded-xl border border-border bg-background p-2.5 text-foreground shadow-lg [&>div]:hidden"
        >
          {items.map((item, index) => (
            <Chip
              key={item.id}
              label={item.name}
              toneIndex={toneIndexOffset + index}
            />
          ))}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
