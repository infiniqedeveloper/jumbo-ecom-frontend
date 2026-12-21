"use client";

import { useState } from "react";

import SearchInput from "@/components/common/search-input";
import ProductFilterListingPreviewBrand from "@/modules/product-filter-configs/components/product-filter-listing-preview-brand";
import ProductFilterListingPreviewCategory from "@/modules/product-filter-configs/components/product-filter-listing-preview-category";
import ProductFilterListingPreviewProduct from "@/modules/product-filter-configs/components/product-filter-listing-preview-product";
import ProductFilterListingPreviewUnit from "@/modules/product-filter-configs/components/product-filter-listing-preview-unit";

interface IProps {
  categoryId?: string | null;
  categoryName?: string | null;
  brandId?: string | null;
  brandName?: string | null;
}

export default function ProductFilterListingPreviewDefaults({
  categoryId,
  categoryName,
  brandId,
  brandName,
}: IProps) {
  const [search, setSearch] = useState("");

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-medium text-muted-foreground">Default filters</p>
      <SearchInput
        value={search}
        onValueChange={setSearch}
        size="sm"
        placeholder="Search by name or description..."
      />
      <ProductFilterListingPreviewCategory
        selectedId={categoryId}
        selectedName={categoryName}
      />
      <ProductFilterListingPreviewBrand
        selectedId={brandId}
        selectedName={brandName}
      />
      <ProductFilterListingPreviewProduct
        categoryId={categoryId}
        brandId={brandId}
      />
      <ProductFilterListingPreviewUnit
        label="Customer buy unit"
        placeholder="All Customer buy unit"
      />
      <ProductFilterListingPreviewUnit
        label="AD sell unit"
        placeholder="All AD sell unit"
      />
    </div>
  );
}
