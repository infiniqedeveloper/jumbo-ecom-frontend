"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getProduct } from "@/services/products";

export function useProductDetail(productId: string | undefined, enabled: boolean) {
  const canFetch = enabled && Boolean(productId);
  const query = useQuery({
    queryKey: queryKeys.products.detail(productId ?? ""),
    queryFn: () => getProduct(productId ?? ""),
    enabled: canFetch,
    refetchOnMount: "always",
  });
  const product = query.data?.status ? query.data.data : undefined;

  return {
    product,
    isLoading: !canFetch || query.isPending || query.isFetching,
  };
}
