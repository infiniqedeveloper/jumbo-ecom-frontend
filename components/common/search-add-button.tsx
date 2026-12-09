"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IProps {
  onClick?: () => void;
  disabled?: boolean;
  "aria-label": string;
  className?: string;
}

export default function SearchAddButton({
  onClick,
  disabled = false,
  "aria-label": ariaLabel,
  className,
}: IProps) {
  return (
    <Button
      type="button"
      size="icon-sm"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "size-8 shrink-0 rounded-md bg-brand-primary p-0 text-white shadow-none hover:bg-brand-primary/90",
        className,
      )}
    >
      <Plus className="size-4" aria-hidden />
    </Button>
  );
}
