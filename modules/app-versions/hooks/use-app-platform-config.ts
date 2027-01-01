"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getAppPlatformConfig } from "@/services/app-platform-configs";
import type { AppPlatform } from "@/types/app-platform-configs";

export function useAppPlatformConfig(platform: AppPlatform, enabled: boolean) {
  const { data, isFetching, isPending, refetch } = useQuery({
    queryKey: queryKeys.appPlatformConfigs.detail(platform),
    queryFn: ({ signal }) => getAppPlatformConfig(platform, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching || isPending : false,
    config: data?.data ?? null,
    refetch,
  };
}
