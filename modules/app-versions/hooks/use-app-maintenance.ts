"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getAppMaintenance } from "@/services/app-versions";

export function useAppMaintenance(enabled: boolean) {
  const { data, isFetching, isPending, refetch } = useQuery({
    queryKey: queryKeys.appMaintenance.detail(),
    queryFn: ({ signal }) => getAppMaintenance(signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching || isPending : false,
    maintenance: data?.data ?? null,
    refetch,
  };
}
