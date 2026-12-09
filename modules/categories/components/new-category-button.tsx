"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IProps {
  onClick?: () => void;
  className?: string;
}

export default function NewCategoryButton({ onClick, className }: IProps) {
  return (
    <Button
      type="button"
      size="sm"
      aria-label="New category"
      onClick={onClick}
      className={cn(
        "h-8 shrink-0 items-center justify-center gap-2 rounded-lg text-sm",
        "size-8 p-0 sm:h-8 sm:w-auto sm:px-3",
        className,
      )}
    >
      <Plus className="size-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Category</span>
    </Button>
  );
}
