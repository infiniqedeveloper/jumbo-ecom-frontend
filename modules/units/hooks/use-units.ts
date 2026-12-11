"use client";

import { useIsMutating, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getUnits } from "@/services/units";
import type { GetUnitsParams } from "@/types/units";

import { UNIT_STATUS_MUTATION_KEY } from "./use-toggle-unit-status";

export function useUnits(params: GetUnitsParams, enabled: boolean) {
  const isStatusUpdating =
    useIsMutating({ mutationKey: UNIT_STATUS_MUTATION_KEY }) > 0;
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.units.list(params),
    queryFn: ({ signal }) => getUnits(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching && !isStatusUpdating : false,
    isPending,
    units: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
