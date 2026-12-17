"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getProductVariationAttributes } from "@/services/products";

export function useProductVariationAttributes(
  productId: string,
  enabled: boolean,
) {
  const query = useQuery({
    queryKey: queryKeys.products.attributes(productId),
    queryFn: () => getProductVariationAttributes(productId),
    enabled: enabled && Boolean(productId),
    refetchOnMount: "always",
  });

  return {
    attributes: query.data?.status ? (query.data.data ?? []) : [],
    isLoading:
      !(enabled && productId) || query.isPending || query.isFetching,
  };
}
