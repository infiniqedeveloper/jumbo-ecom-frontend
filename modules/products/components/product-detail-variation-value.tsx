import CoolImage from "@/components/common/cool-image";
import EmptyValue from "@/components/common/empty-value";
import { formatProductAdjustment } from "@/modules/products/helpers/product-detail-display";

interface IProps {
  value: string;
  imageUrl: string;
  adjustmentType: string;
  adjustmentAmount: number;
}

export default function ProductDetailVariationValue({
  value,
  imageUrl,
  adjustmentType,
  adjustmentAmount,
}: IProps) {
  return (
    <div className="flex flex-col gap-1 border-b border-border px-3 py-3 last:border-b-0 sm:px-5 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
      <div className="flex min-w-0 items-center gap-3">
        {imageUrl ? (
          <CoolImage
            src={imageUrl}
            alt={value || "Value image"}
            width={32}
            height={32}
            className="size-8 shrink-0 rounded-md object-cover"
          />
        ) : null}
        <EmptyValue
          value={value}
          emptyLabel="No value"
          className="min-w-0 font-medium"
        />
      </div>
      <span className="shrink-0 text-sm font-medium text-foreground lg:text-right">
        {formatProductAdjustment(adjustmentType, adjustmentAmount)}
      </span>
    </div>
  );
}
