"use client";

import { useIsMutating, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getBrands } from "@/services/brands";
import type { GetBrandsParams } from "@/types/brands";

import { BRAND_STATUS_MUTATION_KEY } from "./use-toggle-brand-status";

export function useBrands(params: GetBrandsParams, enabled: boolean) {
  const isStatusUpdating =
    useIsMutating({ mutationKey: BRAND_STATUS_MUTATION_KEY }) > 0;
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.brands.list(params),
    queryFn: ({ signal }) => getBrands(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching && !isStatusUpdating : false,
    isPending,
    brands: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
