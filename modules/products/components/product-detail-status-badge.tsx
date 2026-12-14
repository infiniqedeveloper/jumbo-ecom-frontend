import { cn } from "@/lib/utils";

interface IProps {
  isActive: boolean;
}

export default function ProductDetailStatusBadge({ isActive }: IProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        isActive
          ? "bg-emerald-50 text-emerald-700"
          : "bg-muted text-muted-foreground",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          isActive ? "bg-emerald-600" : "bg-muted-foreground",
        )}
        aria-hidden
      />
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}
