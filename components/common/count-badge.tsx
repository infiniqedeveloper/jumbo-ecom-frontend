import { cn } from "@/lib/utils";

interface IProps {
  count: number;
  size?: "default" | "sm";
  padWithZero?: boolean;
  className?: string;
}

export default function CountBadge({
  count,
  size = "default",
  padWithZero = true,
  className,
}: IProps) {
  const safeCount = Math.max(0, Math.trunc(count));
  const countLabel = padWithZero
    ? String(safeCount).padStart(2, "0")
    : String(safeCount);
  const label = safeCount > 99 ? "99+" : countLabel;
  const isOverflow = safeCount > 99;

  return (
    <span
      className={cn(
        "inline-flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-primary font-semibold leading-none text-white tabular-nums",
        size === "sm"
          ? isOverflow
            ? "size-5 text-[8px] tracking-tight"
            : "size-5 text-[10px]"
          : isOverflow
            ? "size-6 text-[8px] tracking-tight"
            : "size-6 text-[11px]",
        safeCount === 0 && "invisible",
        className,
      )}
      aria-hidden={safeCount === 0}
    >
      {label}
    </span>
  );
}
