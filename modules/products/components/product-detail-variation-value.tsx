import { formatProductAdjustment } from "@/modules/products/helpers/product-detail-display";

interface IProps {
  value: string;
  adjustmentType: string;
  adjustmentAmount: number;
}

export default function ProductDetailVariationValue({
  value,
  adjustmentType,
  adjustmentAmount,
}: IProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/20 px-3 py-2.5 sm:gap-3">
      <span className="min-w-0 text-sm font-medium break-words text-foreground">
        {value}
      </span>
      <span className="shrink-0 rounded-full bg-background px-2 py-0.5 text-xs font-medium text-foreground">
        {formatProductAdjustment(adjustmentType, adjustmentAmount)}
      </span>
    </div>
  );
}
