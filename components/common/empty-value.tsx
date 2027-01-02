import { cn } from "@/lib/utils";

interface IProps {
  value?: string | null;
  emptyLabel: string;
  className?: string;
}

export default function EmptyValue({ value, emptyLabel, className }: IProps) {
  const text = typeof value === "string" ? value.trim() : "";

  return (
    <span
      className={cn(
        "text-sm break-words",
        text ? "text-foreground" : "text-muted-foreground",
        className,
      )}
    >
      {text || emptyLabel}
    </span>
  );
}
