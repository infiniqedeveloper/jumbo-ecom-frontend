"use client";

import { useIsMutating, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getAppVersions } from "@/services/app-versions";
import type { GetAppVersionsParams } from "@/types/app-versions";

import { APP_VERSION_STATUS_MUTATION_KEY } from "./use-toggle-app-version-status";

export function useAppVersions(params: GetAppVersionsParams, enabled: boolean) {
  const isStatusUpdating =
    useIsMutating({ mutationKey: APP_VERSION_STATUS_MUTATION_KEY }) > 0;
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.appVersions.list(params),
    queryFn: ({ signal }) => getAppVersions(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching && !isStatusUpdating : false,
    isPending,
    appVersions: data?.data ?? [],
    total: data?.meta?.total ?? 0,
  };
}
