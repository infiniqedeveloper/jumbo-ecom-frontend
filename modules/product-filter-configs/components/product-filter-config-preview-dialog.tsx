"use client";

import CommonDialog from "@/components/common/common-dialog";
import ProductFilterListingPreview from "@/modules/product-filter-configs/components/product-filter-listing-preview";
import { toProductFilterListingPreviewAttributes } from "@/modules/product-filter-configs/helpers/to-product-filter-listing-preview";
import { useProductFilterListingPreview } from "@/modules/product-filter-configs/hooks/use-product-filter-listing-preview";
import { useAuth } from "@/providers/auth-provider";
import type { ProductFilterConfig } from "@/types/product-filter-configs";

interface IProps {
  config: ProductFilterConfig;
  setOpen: (open: boolean) => void;
}

export default function ProductFilterConfigPreviewDialog({
  config,
  setOpen,
}: IProps) {
  const { isAuthenticated } = useAuth();
  const params = {
    ...(config.categoryId ? { categoryId: config.categoryId } : {}),
    ...(config.brandId ? { brandId: config.brandId } : {}),
  };
  const { attributes, isLoading } = useProductFilterListingPreview(
    params,
    isAuthenticated,
  );
  const previewAttributes = toProductFilterListingPreviewAttributes(
    config.items,
    attributes,
  );

  return (
    <CommonDialog
      open
      setOpen={setOpen}
      title={`Listing filters for ${config.scopeName}`}
      className="max-h-[85vh] sm:max-w-xl"
      bodyClassName="max-h-[calc(85vh-3.5rem)] overflow-y-auto"
    >
      <ProductFilterListingPreview
        attributes={previewAttributes}
        isLoading={isLoading}
        isInactive={!config.isActive}
        categoryId={config.categoryId}
        categoryName={config.category?.name}
        brandId={config.brandId}
        brandName={config.brand?.name}
      />
    </CommonDialog>
  );
}
