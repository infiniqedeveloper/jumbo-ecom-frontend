"use client";

import ProductFilterListingPreviewAttribute from "@/modules/product-filter-configs/components/product-filter-listing-preview-attribute";
import type { ProductFilterListingPreviewAttribute as PreviewAttribute } from "@/types/product-filter-configs";

interface IProps {
  attributes: PreviewAttribute[];
  isLoading?: boolean;
  isInactive?: boolean;
}

export default function ProductFilterListingPreview({
  attributes,
  isLoading = false,
  isInactive = false,
}: IProps) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-muted/40 p-3">
      <div>
        <p className="text-sm font-medium text-foreground">
          Product listing preview
        </p>
        <p className="text-xs text-muted-foreground">
          These filters appear on the product listing in this order.
        </p>
      </div>
      {isInactive ? (
        <p className="text-sm text-muted-foreground">
          This configuration is inactive, so listing filters stay hidden.
        </p>
      ) : isLoading ? (
        <p className="text-sm text-muted-foreground">Loading filter values...</p>
      ) : attributes.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No enabled filters are available for this selection.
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
  );
}
