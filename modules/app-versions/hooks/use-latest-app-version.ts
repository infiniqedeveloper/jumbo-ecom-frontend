"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getAppVersions } from "@/services/app-versions";
import type { AppVersionPlatform } from "@/types/app-versions";

export function useLatestAppVersion(
  platform: AppVersionPlatform,
  enabled: boolean,
) {
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.appVersions.latest(platform),
    queryFn: ({ signal }) =>
      getAppVersions(
        {
          platform,
          sortBy: "createdAt",
          sortOrder: "DESC",
          page: 1,
          limit: 1,
        },
        signal,
      ),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching || isPending : false,
    latestAppVersion: data?.data?.[0] ?? null,
  };
}
