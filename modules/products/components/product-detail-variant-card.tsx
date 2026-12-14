import ProductDetailField from "@/modules/products/components/product-detail-field";
import ProductDetailStatusBadge from "@/modules/products/components/product-detail-status-badge";
import ProductDetailVariantOption from "@/modules/products/components/product-detail-variant-option";
import {
  displayProductValue,
  formatProductAdjustmentPrice,
  formatProductAmount,
} from "@/modules/products/helpers/product-detail-display";
import { formatProductUpdatedAt } from "@/modules/products/helpers/format-product-date";
import type { ProductVariant } from "@/types/products";

interface IProps {
  variant: ProductVariant;
}

export default function ProductDetailVariantCard({ variant }: IProps) {
  const options = variant.options ?? [];
  const adjustment =
    variant.priceAdjustmentOverride ?? variant.computedPriceAdjustment;

  return (
    <article className="min-w-0 rounded-2xl border border-border bg-card p-3 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold break-words text-foreground">
            {variant.name}
          </h3>
          <p className="mt-1 font-mono text-xs break-all text-muted-foreground">
            {displayProductValue(variant.sku)}
          </p>
        </div>
        <ProductDetailStatusBadge isActive={variant.isActive} />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {options.length ? (
          options.map((option) => (
            <ProductDetailVariantOption
              key={`${option.attributeId}-${option.attributeValueId}`}
              attributeName={option.attributeName}
              value={option.value}
            />
          ))
        ) : (
          <span className="text-xs text-muted-foreground">No options</span>
        )}
      </div>
      <div className="mt-4 grid gap-3 border-t border-border pt-4 grid-cols-1 sm:grid-cols-2">
        <ProductDetailField
          label="Price Adjustment"
          value={formatProductAdjustmentPrice(adjustment)}
        />
        <ProductDetailField
          label="Images"
          value={formatProductAmount(variant.imageCount)}
        />
        <ProductDetailField
          label="Orders"
          value={formatProductAmount(variant.orderCount)}
        />
        <ProductDetailField
          label="Updated"
          value={formatProductUpdatedAt(variant.updatedAt) || "—"}
        />
        <ProductDetailField
          label="State"
          value={
            variant.isRemoved ? "Removed" : variant.isNew ? "New" : "Saved"
          }
        />
      </div>
    </article>
  );
}
