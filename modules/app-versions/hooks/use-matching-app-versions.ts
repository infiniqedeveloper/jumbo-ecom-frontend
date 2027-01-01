"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getAppVersions } from "@/services/app-versions";
import type { AppPlatform } from "@/types/app-platform-configs";

export function useMatchingAppVersions(
  platform: AppPlatform,
  version: string,
  enabled: boolean,
) {
  const search = version.trim();
  const params = {
    platform,
    ...(search ? { search } : {}),
  };
  const { data, isFetching } = useQuery({
    queryKey: queryKeys.appVersions.list(params),
    queryFn: ({ signal }) => getAppVersions(params, signal),
    enabled: enabled && Boolean(search),
  });

  return {
    isLoading: enabled && Boolean(search) ? isFetching : false,
    versions: (data?.data ?? [])
      .filter((release) => release.platform === platform)
      .map((release) => release.version),
  };
}
