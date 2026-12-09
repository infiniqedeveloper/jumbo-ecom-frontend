"use client";

import { X } from "lucide-react";

import { cn } from "@/lib/utils";

interface IProps {
  onClick?: () => void;
  className?: string;
  "aria-label"?: string;
}

export default function CloseIcon({
  onClick,
  className,
  "aria-label": ariaLabel = "Close",
}: IProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={cn(
        "group absolute flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-destructive",
        className,
      )}
    >
      <X
        className="size-4 stroke-2 transition-[stroke-width] group-hover:stroke-[2.5]"
        aria-hidden
      />
    </button>
  );
}
