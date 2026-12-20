"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getProductFilterConfigs } from "@/services/product-filter-configs";
import type { GetProductFilterConfigsParams } from "@/types/product-filter-configs";

export function useProductFilterConfigs(
  params: GetProductFilterConfigsParams,
  enabled: boolean,
) {
  const { data, isFetching } = useQuery({
    queryKey: queryKeys.productFilterConfigs.list(params),
    queryFn: ({ signal }) => getProductFilterConfigs(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching : false,
    configs: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
