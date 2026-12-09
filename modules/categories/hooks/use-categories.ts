"use client";

import { useIsMutating, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getCategories } from "@/services/categories";
import type { GetCategoriesParams } from "@/types/categories";

import { CATEGORY_STATUS_MUTATION_KEY } from "./use-toggle-category-status";

export function useCategories(params: GetCategoriesParams, enabled: boolean) {
  const isStatusUpdating =
    useIsMutating({ mutationKey: CATEGORY_STATUS_MUTATION_KEY }) > 0;
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.categories.list(params),
    queryFn: ({ signal }) => getCategories(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching && !isStatusUpdating : false,
    isPending,
    categories: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
