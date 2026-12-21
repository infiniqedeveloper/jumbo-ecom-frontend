"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { env } from "@/lib/config";
import { queryKeys } from "@/lib/query-keys";
import { getProducts } from "@/services/products";
import type { GetProductsParams } from "@/types/products";

export function useInfiniteProducts(
  search: string,
  enabled: boolean,
  filters?: Pick<GetProductsParams, "categoryIds" | "brandIds">,
) {
  const trimmedSearch = search.trim();
  const params = {
    limit: env.defaultPageSize,
    isActive: true,
    ...(trimmedSearch ? { search: trimmedSearch } : {}),
    ...(filters?.categoryIds?.length
      ? { categoryIds: filters.categoryIds }
      : {}),
    ...(filters?.brandIds?.length ? { brandIds: filters.brandIds } : {}),
  };
  const query = useInfiniteQuery({
    queryKey: queryKeys.products.list(params),
    queryFn: ({ pageParam, signal }) =>
      getProducts({ ...params, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const meta = lastPage.meta;

      if (!meta || meta.page >= meta.totalPages) return undefined;

      return meta.page + 1;
    },
    enabled,
  });
  const products = query.data?.pages.flatMap((page) => page.data) ?? [];

  return {
    products,
    isLoading: enabled ? query.isLoading : false,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: Boolean(query.hasNextPage),
    fetchNextPage: query.fetchNextPage,
  };
}
