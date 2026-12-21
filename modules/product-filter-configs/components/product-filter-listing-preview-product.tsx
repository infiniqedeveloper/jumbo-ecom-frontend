"use client";

import { useMemo, useState } from "react";

import CustomMultiSelect from "@/components/common/custom-multi-select";
import InputWrapper from "@/components/common/input-wrapper";
import { toPreviewSelectOptions } from "@/modules/product-filter-configs/helpers/to-preview-select-options";
import { useInfiniteProducts } from "@/modules/products/hooks/use-infinite-products";
import { useAuth } from "@/providers/auth-provider";

interface IProps {
  categoryId?: string | null;
  brandId?: string | null;
}

export default function ProductFilterListingPreviewProduct({
  categoryId,
  brandId,
}: IProps) {
  const { isAuthenticated } = useAuth();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const {
    products,
    isLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteProducts(search, isAuthenticated, {
    ...(categoryId ? { categoryIds: [categoryId] } : {}),
    ...(brandId ? { brandIds: [brandId] } : {}),
  });
  const options = useMemo(
    () =>
      toPreviewSelectOptions(products, (product) => product.productName),
    [products],
  );

  return (
    <InputWrapper label="Product">
      <CustomMultiSelect
        size="sm"
        overlayLayer="dialog"
        isSearchable
        options={options}
        value={selected}
        onValueChange={setSelected}
        onSearchChange={setSearch}
        placeholder="All Product"
        searchPlaceholder="Search products..."
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        isLoading={isLoading && options.length === 0}
        onLoadMore={() => {
          void fetchNextPage();
        }}
      />
    </InputWrapper>
  );
}
