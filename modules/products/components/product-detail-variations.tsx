import ProductDetailEmpty from "@/modules/products/components/product-detail-empty";
import ProductDetailVariationCard from "@/modules/products/components/product-detail-variation-card";
import ProductVariationCombinations from "@/modules/products/components/product-variation-combinations";
import { sortActiveByOrder } from "@/modules/products/helpers/product-detail-display";
import type {
  ProductVariant,
  ProductVariationAttribute,
} from "@/types/products";

interface IProps {
  productId: string;
  attributes: ProductVariationAttribute[];
  variants: ProductVariant[];
  isLoading: boolean;
}

export default function ProductDetailVariations({
  productId,
  attributes,
  variants,
  isLoading,
}: IProps) {
  const items = sortActiveByOrder(attributes);

  if (isLoading) {
    return (
      <p className="px-3 py-4 text-sm text-muted-foreground sm:px-5">
        Loading variations...
      </p>
    );
  }

  if (!items.length) {
    return (
      <ProductDetailEmpty
        title="No variations"
        description="This product does not have variations yet."
      />
    );
  }

  return (
    <div className="flex min-w-0 flex-col">
      <div
        className={
          items.length > 1
            ? "grid min-w-0 items-stretch border-b border-border md:grid-cols-2 md:[&>*:nth-child(odd)]:border-r md:[&>*:nth-child(odd)]:border-border"
            : "min-w-0 border-b border-border"
        }
      >
        {items.map((attribute) => (
          <ProductDetailVariationCard
            key={attribute.id}
            attribute={attribute}
          />
        ))}
      </div>
      <ProductVariationCombinations
        productId={productId}
        variants={variants}
        emptyDescription="Save variation attributes to create combinations."
      />
    </div>
  );
}
