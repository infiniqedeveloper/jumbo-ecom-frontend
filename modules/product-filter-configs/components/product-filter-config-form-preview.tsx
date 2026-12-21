"use client";

import { useFormContext, useWatch } from "react-hook-form";

import ProductFilterListingPreview from "@/modules/product-filter-configs/components/product-filter-listing-preview";
import { toProductFilterListingPreviewAttributes } from "@/modules/product-filter-configs/helpers/to-product-filter-listing-preview";
import type { ProductFilterConfigFormValues } from "@/modules/product-filter-configs/helpers/validation-schemas";
import { useProductFilterListingPreview } from "@/modules/product-filter-configs/hooks/use-product-filter-listing-preview";
import { useAuth } from "@/providers/auth-provider";

export default function ProductFilterConfigFormPreview() {
  const { isAuthenticated } = useAuth();
  const { control } = useFormContext<ProductFilterConfigFormValues>();
  const scopeType = useWatch({ control, name: "scopeType" });
  const categoryId = useWatch({ control, name: "categoryId" });
  const brandId = useWatch({ control, name: "brandId" });
  const items = useWatch({ control, name: "items" }) ?? [];
  const canLoad =
    isAuthenticated &&
    ((scopeType === "category" && Boolean(categoryId)) ||
      (scopeType === "brand" && Boolean(brandId)));
  const { attributes, isLoading } = useProductFilterListingPreview(
    {
      ...(scopeType === "category" && categoryId ? { categoryId } : {}),
      ...(scopeType === "brand" && brandId ? { brandId } : {}),
    },
    canLoad,
  );
  const previewAttributes = toProductFilterListingPreviewAttributes(
    items,
    attributes,
  );

  if (!canLoad) return null;

  return (
    <ProductFilterListingPreview
      attributes={previewAttributes}
      isLoading={isLoading}
      categoryId={scopeType === "category" ? categoryId : null}
      brandId={scopeType === "brand" ? brandId : null}
    />
  );
}
