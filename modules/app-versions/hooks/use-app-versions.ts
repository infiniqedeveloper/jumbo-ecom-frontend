"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getAppVersions } from "@/services/app-versions";
import type { GetAppVersionsParams } from "@/types/app-versions";

export function useAppVersions(params: GetAppVersionsParams, enabled: boolean) {
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.appVersions.list(params),
    queryFn: ({ signal }) => getAppVersions(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching || isPending : false,
    appVersions: data?.data ?? [],
    total: data?.meta?.total ?? data?.data?.length ?? 0,
  };
}
