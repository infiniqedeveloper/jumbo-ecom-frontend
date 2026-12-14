import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface IProps {
  label: string;
  value: ReactNode;
  className?: string;
}

export default function ProductDetailField({
  label,
  value,
  className,
}: IProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <div className="mt-1 text-sm font-medium break-words text-foreground">
        {value}
      </div>
    </div>
  );
}
