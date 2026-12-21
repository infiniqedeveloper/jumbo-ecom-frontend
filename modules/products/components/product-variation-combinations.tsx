import ProductDetailEmpty from "@/modules/products/components/product-detail-empty";
import ProductVariationCombinationRow from "@/modules/products/components/product-variation-combination-row";
import { getLiveProductVariants } from "@/modules/products/helpers/variation-attributes";
import type { ProductVariant } from "@/types/products";

interface IProps {
  productId?: string;
  variants: ProductVariant[];
  disabled?: boolean;
  emptyDescription?: string;
  onUpdated?: (variant: ProductVariant) => void;
}

export default function ProductVariationCombinations({
  productId,
  variants,
  disabled = false,
  emptyDescription = "Save variation attributes to create combinations.",
  onUpdated,
}: IProps) {
  const liveVariants = getLiveProductVariants(variants);

  return (
    <section className="min-w-0 bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-3 sm:px-5">
        <h2 className="min-w-0 text-sm font-semibold break-words text-foreground">
          Combinations
        </h2>
        <span className="text-xs text-muted-foreground">{liveVariants.length}</span>
      </div>
      {!productId || !liveVariants.length ? (
        <ProductDetailEmpty
          title="No combinations"
          description={emptyDescription}
        />
      ) : (
        <div>
          {liveVariants.map((variant) => (
            <ProductVariationCombinationRow
              key={variant.id}
              productId={productId}
              variant={variant}
              disabled={disabled}
              onUpdated={onUpdated}
            />
          ))}
        </div>
      )}
    </section>
  );
}
