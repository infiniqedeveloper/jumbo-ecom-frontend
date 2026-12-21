"use client";

import ProductFilterListingPreviewAttribute from "@/modules/product-filter-configs/components/product-filter-listing-preview-attribute";
import ProductFilterListingPreviewDefaults from "@/modules/product-filter-configs/components/product-filter-listing-preview-defaults";
import type { ProductFilterListingPreviewAttribute as PreviewAttribute } from "@/types/product-filter-configs";

interface IProps {
  attributes: PreviewAttribute[];
  isLoading?: boolean;
  isInactive?: boolean;
  categoryId?: string | null;
  categoryName?: string | null;
  brandId?: string | null;
  brandName?: string | null;
}

export default function ProductFilterListingPreview({
  attributes,
  isLoading = false,
  isInactive = false,
  categoryId,
  categoryName,
  brandId,
  brandName,
}: IProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-muted/40 p-3">
      <div>
        <p className="text-sm font-medium text-foreground">
          Product listing preview
        </p>
        <p className="text-xs text-muted-foreground">
          Default filters always appear. Extra filters from this configuration
          follow in the saved order.
        </p>
      </div>
      <ProductFilterListingPreviewDefaults
        categoryId={categoryId}
        categoryName={categoryName}
        brandId={brandId}
        brandName={brandName}
      />
      <div className="flex flex-col gap-3">
        <p className="text-xs font-medium text-muted-foreground">
          Extra filters
        </p>
        {isInactive ? (
          <p className="text-sm text-muted-foreground">
            This configuration is inactive, so extra listing filters stay hidden.
          </p>
        ) : isLoading ? (
          <p className="text-sm text-muted-foreground">
            Loading filter values...
          </p>
        ) : attributes.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No extra filters are enabled for this selection.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {attributes.map((attribute) => (
              <ProductFilterListingPreviewAttribute
                key={attribute.name}
                name={attribute.name}
                values={attribute.values}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
