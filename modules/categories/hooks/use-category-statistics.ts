"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { useAuth } from "@/providers/auth-provider";
import { getCategoryStatistics } from "@/services/categories";
import type { CategoryStatistics } from "@/types/categories";

export function useCategoryStatistics() {
  const { isAuthenticated } = useAuth();
  const { data } = useQuery({
    queryKey: queryKeys.categories.statistics(),
    queryFn: ({ signal }) => getCategoryStatistics(signal),
    enabled: isAuthenticated,
  });

  return {
    statistics: data?.status ? data.data : undefined,
  } satisfies { statistics: CategoryStatistics | undefined };
}
