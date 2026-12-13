"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

import { env } from "@/lib/config";
import { queryKeys } from "@/lib/query-keys";
import { getUnits } from "@/services/units";

export function useInfiniteUnits(search: string, enabled: boolean) {
  const trimmedSearch = search.trim();
  const params = {
    limit: env.defaultPageSize,
    isActive: true,
    ...(trimmedSearch ? { search: trimmedSearch } : {}),
  };
  const query = useInfiniteQuery({
    queryKey: queryKeys.units.list(params),
    queryFn: ({ pageParam, signal }) =>
      getUnits({ ...params, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const meta = lastPage.meta;

      if (!meta || meta.page >= meta.totalPages) return undefined;

      return meta.page + 1;
    },
    enabled,
  });
  const units = query.data?.pages.flatMap((page) => page.data) ?? [];

  return {
    units,
    isLoading: enabled ? query.isLoading : false,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: Boolean(query.hasNextPage),
    fetchNextPage: query.fetchNextPage,
  };
}
