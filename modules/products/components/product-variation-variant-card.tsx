"use client";

import FileUpload from "@/components/common/file-upload";
import EmptyValue from "@/components/common/empty-value";
import ProductDetailStatusBadge from "@/modules/products/components/product-detail-status-badge";
import {
  displayProductValue,
  formatProductAdjustmentPrice,
  formatProductAmount,
} from "@/modules/products/helpers/product-detail-display";
import {
  PRODUCT_IMAGE_ACCEPT,
  PRODUCT_IMAGE_MAX_BYTES,
} from "@/modules/products/helpers/product-image-file";
import type { ProductVariant, ProductVariantImage } from "@/types/products";

interface IProps {
  variant: ProductVariant;
  files: File[];
  savedImages: ProductVariantImage[];
  disabled?: boolean;
  onFilesChange: (files: File[]) => void;
  onRemoveSaved: (imageId: string) => void;
}

export default function ProductVariationVariantCard({
  variant,
  files,
  savedImages,
  disabled = false,
  onFilesChange,
  onRemoveSaved,
}: IProps) {
  const adjustment =
    variant.priceAdjustmentOverride ?? variant.computedPriceAdjustment;
  const savedImageCount = variant.imageCount;

  return (
    <article className="min-w-0 rounded-xl border border-border bg-card p-3 sm:p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold break-words text-foreground">
            {variant.name}
          </h3>
          <p className="mt-1">
            <EmptyValue
              value={displayProductValue(variant.sku)}
              emptyLabel="No SKU"
              className="font-mono text-xs break-all"
            />
          </p>
        </div>
        <ProductDetailStatusBadge isActive={variant.isActive} />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {formatProductAdjustmentPrice(adjustment) || "No adjustment"}
        {" · "}
        {savedImageCount > 0
          ? `${formatProductAmount(savedImageCount)} saved images`
          : "No saved images"}
      </p>
      <div className="mt-3">
        <FileUpload
          multiple
          files={files}
          onFilesChange={onFilesChange}
          accept={PRODUCT_IMAGE_ACCEPT}
          formatLabel="PNG, JPG"
          maxSize={PRODUCT_IMAGE_MAX_BYTES}
          disabled={disabled}
          existingItems={savedImages.map((image) => ({
            id: image.id,
            src: image.filePath,
            fileName: image.originalFileName,
          }))}
          onRemoveExisting={onRemoveSaved}
          listClassName="flex flex-wrap"
          itemClassName="aspect-auto size-16 shrink-0 sm:size-20"
        />
      </div>
    </article>
  );
}
