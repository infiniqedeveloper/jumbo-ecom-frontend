"use client";

import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const CHIP_TONES = [
  "bg-warning/40",
  "bg-destructive/10",
  "bg-muted",
  "bg-brand-accent/20",
] as const;

interface IProps {
  label: string;
  onRemove?: () => void;
  toneIndex?: number;
  color?: string;
  className?: string;
}

export default function Chip({
  label,
  onRemove,
  toneIndex = 0,
  color,
  className,
}: IProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-[14px]",
        color ? "text-white" : "text-foreground",
        !color && CHIP_TONES[toneIndex % CHIP_TONES.length],
        className,
      )}
      style={color ? { backgroundColor: color } : undefined}
    >
      {label}
      {onRemove ? (
        <button
          type="button"
          className={cn(
            "cursor-pointer hover:text-red-500",
            color ? "text-white/80 hover:text-white" : "text-foreground/50",
          )}
          aria-label={`Remove ${label}`}
          onClick={onRemove}
        >
          <X className="size-3.5" aria-hidden />
        </button>
      ) : null}
    </span>
  );
}
