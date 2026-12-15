import EmptyValue from "@/components/common/empty-value";
import { cn } from "@/lib/utils";

interface IProps {
  label: string;
  value?: string | null;
  emptyLabel: string;
  className?: string;
}

export default function ProductDetailField({
  label,
  value,
  emptyLabel,
  className,
}: IProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      <div className="mt-1">
        <EmptyValue value={value} emptyLabel={emptyLabel} className="font-medium" />
      </div>
    </div>
  );
}
