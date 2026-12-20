"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { loadProductVariations } from "@/modules/products/helpers/load-product-variations";

export function useProductFormVariations(
  productId: string | undefined,
  enabled: boolean,
) {
  const query = useQuery({
    queryKey: queryKeys.products.formVariations(productId ?? ""),
    queryFn: () => loadProductVariations(productId ?? ""),
    enabled: enabled && Boolean(productId),
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: Infinity,
    retry: false,
  });

  return {
    variations: query.data,
    isLoadingVariations: query.isPending && query.fetchStatus !== "idle",
    isVariationsError: query.isError,
    variationsError: query.error,
  };
}
