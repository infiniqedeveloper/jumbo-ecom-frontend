"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { toAppVersionHistoryRows } from "@/modules/app-versions/helpers/history-display";
import { getAppVersionHistory } from "@/services/app-versions";
import type { GetAppVersionHistoryParams } from "@/types/app-versions";

export function useAppVersionHistory(
  params: GetAppVersionHistoryParams,
  enabled: boolean,
) {
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.appVersionHistory.list(params),
    queryFn: ({ signal }) => getAppVersionHistory(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching || isPending : false,
    history: toAppVersionHistoryRows(data?.data),
    total: data?.meta?.total ?? 0,
  };
}
