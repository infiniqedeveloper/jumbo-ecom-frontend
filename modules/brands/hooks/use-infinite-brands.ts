"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { env } from "@/lib/config";
import { queryKeys } from "@/lib/query-keys";
import { getBrands } from "@/services/brands";

export function useInfiniteBrands(search: string, enabled: boolean) {
  const trimmedSearch = search.trim();
  const params = {
    limit: env.defaultPageSize,
    isActive: true,
    ...(trimmedSearch ? { search: trimmedSearch } : {}),
  };
  const query = useInfiniteQuery({
    queryKey: queryKeys.brands.list(params),
    queryFn: ({ pageParam, signal }) =>
      getBrands({ ...params, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const meta = lastPage.meta;

      if (!meta || meta.page >= meta.totalPages) return undefined;

      return meta.page + 1;
    },
    enabled,
  });
  const brands = query.data?.pages.flatMap((page) => page.data) ?? [];

  return {
    brands,
    isLoading: enabled ? query.isLoading : false,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: Boolean(query.hasNextPage),
    fetchNextPage: query.fetchNextPage,
  };
}
