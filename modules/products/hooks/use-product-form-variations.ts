"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { loadProductForm } from "@/modules/products/helpers/load-product-form";

export function useProductFormVariations(
  productId: string | undefined,
  enabled: boolean,
) {
  const query = useQuery({
    queryKey: queryKeys.products.form(productId ?? ""),
    queryFn: () => loadProductForm(productId ?? ""),
    enabled: enabled && Boolean(productId),
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    staleTime: Infinity,
    retry: false,
  });

  return {
    variations: query.data?.variations,
    isLoadingVariations: query.isPending && query.fetchStatus !== "idle",
    isVariationsError: query.isError,
    variationsError: query.error,
  };
}
