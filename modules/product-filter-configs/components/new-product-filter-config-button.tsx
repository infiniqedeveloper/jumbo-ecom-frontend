"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IProps {
  onClick?: () => void;
  className?: string;
  isLabelVisible?: boolean;
}

export default function NewProductFilterConfigButton({
  onClick,
  className,
  isLabelVisible = false,
}: IProps) {
  return (
    <Button
      type="button"
      size="sm"
      aria-label="New filter configuration"
      onClick={onClick}
      className={cn(
        "h-8 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm",
        isLabelVisible ? "w-auto px-3" : "size-8 p-0 sm:h-8 sm:w-auto sm:px-3",
        className,
      )}
    >
      <Plus className="size-4 shrink-0" aria-hidden="true" />
      <span className={isLabelVisible ? "inline" : "hidden sm:inline"}>
        Filter
      </span>
    </Button>
  );
}
