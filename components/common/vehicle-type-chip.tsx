import { X } from "lucide-react";

import { cn } from "@/lib/utils";

const VEHICLE_TYPE_TONES = [
  "bg-violet-100/80",
  "bg-cyan-100/80",
  "bg-sky-100/80",
] as const;

interface IProps {
  name: string;
  color?: string | null;
  toneIndex?: number;
  className?: string;
  onRemove?: () => void;
}

export default function VehicleTypeChip({
  name,
  color,
  toneIndex = 0,
  className,
  onRemove,
}: IProps) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full min-w-0 items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium",
        color ? "text-foreground" : VEHICLE_TYPE_TONES[toneIndex % VEHICLE_TYPE_TONES.length],
        className,
      )}
      style={
        color
          ? {
              backgroundColor: `color-mix(in srgb, ${color} 14%, white)`,
              borderColor: `color-mix(in srgb, ${color} 35%, white)`,
              color,
            }
          : undefined
      }
      title={name}
    >
      <span className="min-w-0 truncate">{name}</span>
      {onRemove ? (
        <button
          type="button"
          className="shrink-0 cursor-pointer text-current/60 hover:text-current"
          aria-label={`Remove ${name}`}
          onClick={onRemove}
        >
          <X className="size-3" aria-hidden />
        </button>
      ) : null}
    </span>
  );
}
