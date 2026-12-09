"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IProps {
  children: ReactNode;
  icon?: LucideIcon;
  onClick?: () => void;
  className?: string;
}

export default function DashedButton({
  children,
  icon: Icon,
  onClick,
  className,
}: IProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      className={cn(
        "h-11 w-full gap-2 rounded-xl border border-dashed border-border bg-brand-primary/5 text-sm font-medium text-foreground hover:bg-brand-primary/10 hover:text-foreground",
        className,
      )}
      onClick={onClick}
    >
      {Icon ? <Icon className="size-4 shrink-0" aria-hidden /> : null}
      {children}
    </Button>
  );
}
