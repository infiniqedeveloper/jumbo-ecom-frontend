import ProductDetailEmpty from "@/modules/products/components/product-detail-empty";
import ProductDetailVariantCard from "@/modules/products/components/product-detail-variant-card";
import ProductDetailVariationCard from "@/modules/products/components/product-detail-variation-card";
import { sortActiveByOrder } from "@/modules/products/helpers/product-detail-display";
import type {
  ProductVariant,
  ProductVariationAttribute,
} from "@/types/products";

interface IProps {
  attributes: ProductVariationAttribute[];
  variants: ProductVariant[];
  isLoading: boolean;
  isLoadingVariants: boolean;
}

export default function ProductDetailVariations({
  attributes,
  variants,
  isLoading,
  isLoadingVariants,
}: IProps) {
  const items = sortActiveByOrder(attributes);

  if (isLoading) {
    return (
      <p className="px-3 py-4 text-sm text-muted-foreground sm:px-4">
        Loading variations...
      </p>
    );
  }

  if (!items.length && !variants.length && !isLoadingVariants) {
    return (
      <div className="px-3 py-4 sm:px-4">
        <ProductDetailEmpty
          title="No variations"
          description="This product does not have variations yet."
        />
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-4 px-3 py-4 sm:px-4">
      {items.length ? (
        <div className="grid min-w-0 gap-3 sm:gap-4 lg:grid-cols-2">
          {items.map((attribute) => (
            <ProductDetailVariationCard
              key={attribute.id}
              attribute={attribute}
            />
          ))}
        </div>
      ) : (
        <ProductDetailEmpty
          title="No variation attributes"
          description="This product does not have variation attributes yet."
        />
      )}
      <section className="flex min-w-0 flex-col gap-3">
        <h2 className="text-sm font-semibold text-foreground">Variants</h2>
        {isLoadingVariants ? (
          <p className="text-sm text-muted-foreground">Loading variants...</p>
        ) : variants.length ? (
          <div className="grid min-w-0 gap-3 sm:gap-4 lg:grid-cols-2">
            {variants.map((variant) => (
              <ProductDetailVariantCard key={variant.id} variant={variant} />
            ))}
          </div>
        ) : (
          <ProductDetailEmpty
            title="No variants"
            description="This product does not have variants yet."
          />
        )}
      </section>
    </div>
  );
}
