"use client";

import { useIsMutating, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getProducts } from "@/services/products";
import type { GetProductsParams } from "@/types/products";

import { PRODUCT_STATUS_MUTATION_KEY } from "./use-toggle-product-status";

export function useProducts(params: GetProductsParams, enabled: boolean) {
  const isStatusUpdating =
    useIsMutating({ mutationKey: PRODUCT_STATUS_MUTATION_KEY }) > 0;
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.products.list(params),
    queryFn: ({ signal }) => getProducts(params, signal),
    enabled,
    refetchOnMount: "always",
  });

  return {
    isLoading: !enabled || (isFetching && !isStatusUpdating),
    isPending,
    products: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
