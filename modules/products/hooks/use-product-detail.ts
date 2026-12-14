"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getProduct } from "@/services/products";

export function useProductDetail(productId: string | undefined, enabled: boolean) {
  const query = useQuery({
    queryKey: queryKeys.products.detail(productId ?? ""),
    queryFn: () => getProduct(productId ?? ""),
    enabled: enabled && Boolean(productId),
  });

  return {
    product: query.data?.status ? query.data.data : undefined,
    isLoading: query.isPending && query.fetchStatus !== "idle",
  };
}
