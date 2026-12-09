import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IProps {
  title: string;
  description: string;
  actionLabel: string;
  icon: LucideIcon;
  onAction: () => void;
  className?: string;
}

const actionClassName =
  "mt-1 h-8 w-auto gap-1.5 rounded-lg border-border bg-white px-3 text-xs font-medium text-foreground hover:bg-muted hover:text-foreground";

export default function EmptySection({
  title,
  description,
  actionLabel,
  icon: Icon,
  onAction,
  className,
}: IProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-card px-4 py-10 text-center",
        className,
      )}
    >
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={actionClassName}
        onClick={onAction}
      >
        <Icon className="size-3.5" aria-hidden />
        {actionLabel}
      </Button>
    </div>
  );
}
