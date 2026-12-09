import { cn } from "@/lib/utils";

interface IProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export default function CircularProgress({
  value,
  size = 22,
  strokeWidth = 3,
  className,
}: IProps) {
  const isOverTotal = value > 100;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(Math.max(value, 0), 100);
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <span
      className={cn("inline-flex items-center gap-1.5", className)}
      aria-label={`${value} percent`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          className="stroke-muted-foreground/25"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          className={isOverTotal ? "stroke-destructive" : "stroke-orange-500"}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span
        className={cn(
          "text-sm font-bold",
          isOverTotal ? "text-destructive" : "text-foreground",
        )}
      >
        {value}%
      </span>
    </span>
  );
}
