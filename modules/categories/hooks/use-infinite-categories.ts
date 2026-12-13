"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { env } from "@/lib/config";
import { queryKeys } from "@/lib/query-keys";
import { getCategories } from "@/services/categories";

export function useInfiniteCategories(search: string, enabled: boolean) {
  const trimmedSearch = search.trim();
  const params = {
    limit: env.defaultPageSize,
    ...(trimmedSearch ? { search: trimmedSearch } : {}),
  };
  const query = useInfiniteQuery({
    queryKey: queryKeys.categories.list(params),
    queryFn: ({ pageParam, signal }) =>
      getCategories({ ...params, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const meta = lastPage.meta;

      if (!meta || meta.page >= meta.totalPages) return undefined;

      return meta.page + 1;
    },
    enabled,
  });
  const categories = query.data?.pages.flatMap((page) => page.data) ?? [];

  return {
    categories,
    isLoading: enabled ? query.isLoading : false,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: Boolean(query.hasNextPage),
    fetchNextPage: query.fetchNextPage,
  };
}
