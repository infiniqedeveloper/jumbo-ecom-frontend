import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface IProps {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  className?: string;
}

export default function InfoRow({
  icon: Icon,
  label,
  value,
  className,
}: IProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1",
        "sm:flex-row sm:items-center sm:justify-between sm:gap-6",
        className,
      )}
    >
      <div className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground sm:text-sm">
        <Icon
          className="size-3.5 shrink-0 sm:size-4"
          strokeWidth={1.75}
          aria-hidden
        />
        <span>{label}</span>
      </div>
      <div className="min-w-0 text-sm font-medium text-foreground sm:text-right">
        {value}
      </div>
    </div>
  );
}
