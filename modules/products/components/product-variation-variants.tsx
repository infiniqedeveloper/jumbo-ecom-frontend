"use client";

import ProductVariationVariantCard from "@/modules/products/components/product-variation-variant-card";
import type { ProductVariant, ProductVariantImage } from "@/types/products";

interface IProps {
  variants: ProductVariant[];
  filesByVariantId: Record<string, File[]>;
  savedImages: ProductVariantImage[];
  disabled?: boolean;
  onFilesChange: (variantId: string, files: File[]) => void;
  onRemoveSaved: (imageId: string) => void;
}

export default function ProductVariationVariants({
  variants,
  filesByVariantId,
  savedImages,
  disabled = false,
  onFilesChange,
  onRemoveSaved,
}: IProps) {
  const visibleVariants = variants.filter((variant) => !variant.isRemoved);

  return (
    <section className="flex min-w-0 flex-col gap-3 px-3 pb-4 sm:px-6 sm:pb-5">
      <h2 className="text-sm font-semibold text-foreground">Variants</h2>
      {visibleVariants.length ? (
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          {visibleVariants.map((variant) => (
            <ProductVariationVariantCard
              key={variant.id}
              variant={variant}
              files={filesByVariantId[variant.id] ?? []}
              savedImages={savedImages.filter(
                (image) => image.variantId === variant.id,
              )}
              disabled={disabled}
              onFilesChange={(files) => onFilesChange(variant.id, files)}
              onRemoveSaved={onRemoveSaved}
            />
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          Save variation attributes to create the variants.
        </p>
      )}
    </section>
  );
}
