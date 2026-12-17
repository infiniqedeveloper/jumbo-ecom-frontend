"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getProductVariants } from "@/services/products";

export function useProductVariants(productId: string, enabled: boolean) {
  const query = useQuery({
    queryKey: queryKeys.products.variants(productId),
    queryFn: () => getProductVariants(productId),
    enabled: enabled && Boolean(productId),
    refetchOnMount: "always",
  });

  return {
    variants: query.data?.status ? (query.data.data ?? []) : [],
    isLoading:
      !(enabled && productId) || query.isPending || query.isFetching,
  };
}
