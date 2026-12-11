"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { useAuth } from "@/providers/auth-provider";
import { getUnitStatistics } from "@/services/units";
import type { UnitStatistics } from "@/types/units";

export function useUnitStatistics() {
  const { isAuthenticated } = useAuth();
  const { data } = useQuery({
    queryKey: queryKeys.units.statistics(),
    queryFn: ({ signal }) => getUnitStatistics(signal),
    enabled: isAuthenticated,
  });

  return {
    statistics: data?.status ? data.data : undefined,
  } satisfies { statistics: UnitStatistics | undefined };
}
