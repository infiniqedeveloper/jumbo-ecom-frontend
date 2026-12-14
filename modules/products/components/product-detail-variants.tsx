import ProductDetailEmpty from "@/modules/products/components/product-detail-empty";
import ProductDetailVariantCard from "@/modules/products/components/product-detail-variant-card";
import type { ProductVariant } from "@/types/products";

interface IProps {
  variants: ProductVariant[];
  isLoading: boolean;
}

export default function ProductDetailVariants({ variants, isLoading }: IProps) {
  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading variants...</p>;
  }

  if (!variants.length) {
    return (
      <ProductDetailEmpty
        title="No variants"
        description="This product does not have variants yet."
      />
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {variants.map((variant) => (
        <ProductDetailVariantCard key={variant.id} variant={variant} />
      ))}
    </div>
  );
}
