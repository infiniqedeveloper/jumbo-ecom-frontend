"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { useAuth } from "@/providers/auth-provider";
import { getBrandStatistics } from "@/services/brands";
import type { BrandStatistics } from "@/types/brands";

export function useBrandStatistics() {
  const { isAuthenticated } = useAuth();
  const { data } = useQuery({
    queryKey: queryKeys.brands.statistics(),
    queryFn: ({ signal }) => getBrandStatistics(signal),
    enabled: isAuthenticated,
  });

  return {
    statistics: data?.status ? data.data : undefined,
  } satisfies { statistics: BrandStatistics | undefined };
}
