"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { getAuditLogs } from "@/services/audit-logs";
import type { GetAuditLogsParams } from "@/types/audit-logs";

export function useAuditLogs(params: GetAuditLogsParams, enabled: boolean) {
  const { data, isFetching, isPending } = useQuery({
    queryKey: queryKeys.auditLogs.list(params),
    queryFn: ({ signal }) => getAuditLogs(params, signal),
    enabled,
  });

  return {
    isLoading: enabled ? isFetching || isPending : false,
    auditLogs: data?.data ?? [],
    total: data?.meta?.total ?? data?.data?.length ?? 0,
  };
}
