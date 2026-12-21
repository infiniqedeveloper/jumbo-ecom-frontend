import ProductVariantStatusSwitch from "@/modules/products/components/product-variant-status-switch";
import type { ProductVariant } from "@/types/products";

interface IProps {
  productId: string;
  variant: ProductVariant;
  disabled?: boolean;
  onUpdated?: (variant: ProductVariant) => void;
}

export default function ProductVariationCombinationRow({
  productId,
  variant,
  disabled = false,
  onUpdated,
}: IProps) {
  const options = variant.options ?? [];

  return (
    <div className="flex min-w-0 flex-col gap-2 border-b border-border px-3 py-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="min-w-0">
        <p className="text-sm font-medium break-words text-foreground">
          {variant.name}
        </p>
        {options.length ? (
          <p className="mt-1 text-xs break-words text-muted-foreground">
            {options
              .map((option) => `${option.attributeName}: ${option.value}`)
              .join(" · ")}
          </p>
        ) : null}
      </div>
      <ProductVariantStatusSwitch
        productId={productId}
        variant={variant}
        disabled={disabled}
        onUpdated={onUpdated}
      />
    </div>
  );
}
