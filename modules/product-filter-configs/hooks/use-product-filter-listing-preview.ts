"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getProductFilterListingPreview } from "@/services/product-filter-configs";
import type { GetProductFilterAttributeNamesParams } from "@/types/product-filter-configs";

export function useProductFilterListingPreview(
  params: GetProductFilterAttributeNamesParams,
  enabled: boolean,
) {
  const { data, isFetching } = useQuery({
    queryKey: queryKeys.productFilterConfigs.listingPreview(params),
    queryFn: ({ signal }) => getProductFilterListingPreview(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching : false,
    attributes: data?.data?.attributes ?? [],
  };
}
