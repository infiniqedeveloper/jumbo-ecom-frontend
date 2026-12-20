"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getProductFilterAttributeNames } from "@/services/product-filter-configs";
import type { GetProductFilterAttributeNamesParams } from "@/types/product-filter-configs";

export function useProductFilterAttributeNames(
  params: GetProductFilterAttributeNamesParams,
  enabled: boolean,
) {
  const { data, isFetching } = useQuery({
    queryKey: queryKeys.productFilterConfigs.attributeNames(params),
    queryFn: ({ signal }) => getProductFilterAttributeNames(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching : false,
    attributeNames: data?.data?.attributeNames ?? [],
  };
}
